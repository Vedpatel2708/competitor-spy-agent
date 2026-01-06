from pydantic import BaseModel, Field
from typing import List, Optional

class Competitor(BaseModel):
    name: str
    url: str
    key_differentiator: Optional[str] = "Unknown"

class SpyRequest(BaseModel):
    target_company: str
    target_url: str

class AnalysisSection(BaseModel):
    title: str
    score: int
    details: str

class SpyReport(BaseModel):
    executive_summary: str
    competitors: List[Competitor]
    pricing_analysis: AnalysisSection
    feature_analysis: AnalysisSection
    marketing_analysis: AnalysisSection
    recommendations: List[str]