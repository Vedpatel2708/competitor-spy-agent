import os
from dotenv import load_dotenv # Import this to read .env

# Load environment variables from .env file
load_dotenv()

import json
from typing import TypedDict, List
from langgraph.graph import StateGraph, END
from langchain_groq import ChatGroq
from langchain_core.messages import SystemMessage, HumanMessage
from langchain_core.output_parsers import JsonOutputParser
from langchain_community.tools import DuckDuckGoSearchRun
from langchain_community.document_loaders import AsyncHtmlLoader
from langchain_community.document_transformers import Html2TextTransformer

from models import SpyReport, Competitor

# --- CONFIGURATION ---
# It will now auto-detect GROQ_API_KEY from the environment
api_key = os.getenv("GROQ_API_KEY")

if not api_key:
    raise ValueError("❌ GROQ_API_KEY not found! Make sure your .env file is created in the backend folder.")

llm = ChatGroq(
    api_key=api_key, 
    model="llama-3.3-70b-versatile", 
    temperature=0
)

# --- STATE ---
class AgentState(TypedDict):
    target: str
    url: str
    competitor_list: List[dict]
    scraped_data: dict
    final_report: dict

# --- NODES ---

def node_research(state: AgentState):
    print(f"🕵️ RESEARCHING (via Groq): {state['target']}")
    search = DuckDuckGoSearchRun()
    query = f"top 3 direct competitors of {state['target']} company website url"
    results = search.run(query)
    
    # AI parses the search results into structured JSON
    prompt = f"""
    Analyze these search results: {results}
    Identify 3 top competitors for {state['target']}.
    Return ONLY a JSON list: [{{"name": "Comp A", "url": "http://..."}}]
    """
    
    response = llm.invoke([HumanMessage(content=prompt)])
    
    try:
        content = response.content.replace("```json", "").replace("```", "")
        competitors = json.loads(content)
    except:
        competitors = []
        
    return {"competitor_list": competitors}

async def node_scrape(state: AgentState):
    print(f"🕷️ SCRAPING...")
    
    if not state['competitor_list']:
        return {"scraped_data": {}}

    urls = [c.get('url') for c in state['competitor_list'] if c.get('url')]
    if state['url']: 
        urls.append(state['url'])
    
    if not urls:
        return {"scraped_data": {}}

    try:
        loader = AsyncHtmlLoader(urls)
        docs = loader.load()
        html2text = Html2TextTransformer()
        docs_transformed = html2text.transform_documents(docs)
        
        data_map = {}
        for doc, url in zip(docs_transformed, urls):
            data_map[url] = doc.page_content[:5000] # Limit context
    except Exception as e:
        print(f"Scraping Error: {e}")
        data_map = {}
        
    return {"scraped_data": data_map}

def node_analyze(state: AgentState):
    print(f"🧠 ANALYZING (via Groq)...")
    
    parser = JsonOutputParser(pydantic_object=SpyReport)
    format_instructions = parser.get_format_instructions()
    
    context = ""
    for url, txt in state['scraped_data'].items():
        context += f"\n--- SOURCE: {url} ---\n{txt[:1000]}\n"

    if not context:
        context = "No data could be scraped. Generate a report based on general knowledge."

    prompt = f"""
    You are a Corporate Spy. Analyze the following scraped data for target: {state['target']}.
    
    DATA:
    {context}
    
    {format_instructions}
    """
    
    response = llm.invoke([HumanMessage(content=prompt)])
    
    try:
        parsed_report = parser.invoke(response)
    except Exception as e:
        print(f"Parsing Error: {e}")
        parsed_report = {
            "executive_summary": "Error parsing report from AI.",
            "competitors": [],
            "pricing_analysis": {"title": "Error", "score": 0, "details": "N/A"},
            "feature_analysis": {"title": "Error", "score": 0, "details": "N/A"},
            "marketing_analysis": {"title": "Error", "score": 0, "details": "N/A"},
            "recommendations": ["Check logs for parsing error."]
        }
    
    return {"final_report": parsed_report}

# --- COMPILE GRAPH ---
workflow = StateGraph(AgentState)
workflow.add_node("researcher", node_research)
workflow.add_node("scraper", node_scrape)
workflow.add_node("analyst", node_analyze)

workflow.set_entry_point("researcher")
workflow.add_edge("researcher", "scraper")
workflow.add_edge("scraper", "analyst")
workflow.add_edge("analyst", END)

app_graph = workflow.compile()