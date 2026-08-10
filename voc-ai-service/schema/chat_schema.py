from datetime import date
from pydantic import BaseModel
from typing import Optional, List


class SendMessageRequest(BaseModel):
    ticket_id: int
    name: str
    email: str
    phone: str
    company_code:str
    company_name:str

    order_no:int
    order_date:date
    order_status:str
    pay_method:str
    total_price:int
    discount_price:int
    ticket_date:date

    product_no:int
    category_code:str
    price:int
    product_name:str
    brand_code:str
    brand_name:str
    color:str

    content:str




class SendMessageResponse(BaseModel):
    ticket_id: int
    gubun: str
    message: str
