#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
飞书多维表格 API 测试脚本
用于测试 MBTI 测试结果写入飞书表格
"""

import requests
import json
import time
from datetime import datetime

class FeishuBitableAPI:
    """飞书多维表格 API 客户端"""
    
    def __init__(self, app_id=None, app_secret=None, app_token=None, table_id=None):
        """
        初始化飞书 API 客户端
        
        Args:
            app_id: 飞书应用 ID
            app_secret: 飞书应用密钥
            app_token: 多维表格 App Token
            table_id: 数据表 Table ID
        """
        self.app_id = app_id
        self.app_secret = app_secret
        self.app_token = app_token
        self.table_id = table_id
        self.access_token = None
        self.token_expire_time = 0
        
    def get_tenant_access_token(self):
        """获取租户访问令牌"""
        url = "https://open.feishu.cn/open-apis/auth/v3/tenant_access_token/internal"
        payload = json.dumps({
            "app_id": self.app_id,
            "app_secret": self.app_secret
        })
        headers = {"Content-Type": "application/json"}
        
        try:
            response = requests.post(url, headers=headers, data=payload)
            result = response.json()
            
            if result.get("code") == 0:
                self.access_token = result["tenant_access_token"]
                # 令牌有效期为2小时，这里设置为1.5小时后过期
                self.token_expire_time = time.time() + 5400
                print(f"✅ 成功获取访问令牌，有效期至：{datetime.fromtimestamp(self.token_expire_time)}")
                return True
            else:
                print(f"❌ 获取访问令牌失败：{result.get('msg')}")
                return False
        except Exception as e:
            print(f"❌ 请求失败：{e}")
            return False
    
    def ensure_token_valid(self):
        """确保访问令牌有效"""
        if not self.access_token or time.time() >= self.token_expire_time:
            print("🔄 访问令牌已过期或不存在，正在重新获取...")
            return self.get_tenant_access_token()
        return True
    
    def insert_record(self, fields_data):
        """插入单条记录到飞书表格"""
        if not self.ensure_token_valid():
            return False
            
        url = f"https://open.feishu.cn/open-apis/bitable/v1/apps/{self.app_token}/tables/{self.table_id}/records"
        
        headers = {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
        
        # 添加测试时间
        fields_with_time = fields_data.copy()
        fields_with_time["测试时间"] = int(time.time() * 1000)  # 毫秒时间戳
        
        payload = json.dumps({
            "fields": fields_with_time
        })
        
        try:
            response = requests.post(url, headers=headers, data=payload)
            result = response.json()
            
            if result.get("code") == 0:
                record_id = result["data"]["record"]["record_id"]
                print(f"✅ 成功插入记录，Record ID: {record_id}")
                return True, record_id
            else:
                print(f"❌ 插入记录失败：{result.get('msg')}")
                return False, None
        except Exception as e:
            print(f"❌ 请求失败：{e}")
            return False, None
    
    def batch_insert_records(self, records_list):
        """批量插入多条记录到飞书表格"""
        if not self.ensure_token_valid():
            return False
            
        url = f"https://open.feishu.cn/open-apis/bitable/v1/apps/{self.app_token}/tables/{self.table_id}/records/batch_create"
        
        headers = {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
        
        # 添加测试时间到每条记录
        processed_records = []
        for record in records_list:
            fields_with_time = record["fields"].copy()
            fields_with_time["测试时间"] = int(time.time() * 1000)
            processed_records.append({"fields": fields_with_time})
        
        payload = json.dumps({
            "records": processed_records
        })
        
        try:
            response = requests.post(url, headers=headers, data=payload)
            result = response.json()
            
            if result.get("code") == 0:
                inserted_count = len(result["data"]["records"])
                print(f"✅ 成功批量插入 {inserted_count} 条记录")
                return True, inserted_count
            else:
                print(f"❌ 批量插入失败：{result.get('msg')}")
                return False, 0
        except Exception as e:
            print(f"❌ 请求失败：{e}")
            return False, 0
    
    def list_records(self, page_size=20):
        """列出表格中的记录"""
        if not self.ensure_token_valid():
            return False
            
        url = f"https://open.feishu.cn/open-apis/bitable/v1/apps/{self.app_token}/tables/{self.table_id}/records"
        
        headers = {
            "Authorization": f"Bearer {self.access_token}",
            "Content-Type": "application/json"
        }
        
        params = {
            "page_size": page_size
        }
        
        try:
            response = requests.get(url, headers=headers, params=params)
            result = response.json()
            
            if result.get("code") == 0:
                records = result["data"]["items"]
                print(f"✅ 成功获取 {len(records)} 条记录")
                return True, records
            else:
                print(f"❌ 获取记录失败：{result.get('msg')}")
                return False, []
        except Exception as e:
            print(f"❌ 请求失败：{e}")
            return False, []

def create_sample_mbti_data():
    """创建示例 MBTI 测试数据"""
    return {
        "姓名": "测试学员",
        "邮箱": "test@example.com",
        "部门/班级": "测试部",
        "MBTI类型": "INTJ",
        "E/I得分": 25,
        "S/N得分": 30,
        "T/F得分": 28,
        "J/P得分": 22,
        "总分": 240,
        "各维度倾向": "内倾型(I) 直觉型(N) 思维型(T) 判断型(J)",
        "性格描述": "INTJ型的人具有战略眼光、独立性强、善于分析和解决问题。他们是天生的策略家，喜欢规划未来，追求效率和完美。",
        "完成状态": "已完成"
    }

def main():
    """主函数 - 测试飞书 API"""
    print("🚀 飞书多维表格 API 测试")
    print("=" * 50)
    
    # 从用户输入获取配置信息
    print("\n请提供以下配置信息（可以先使用测试数据）：")
    
    app_id = input("请输入 App ID (按Enter使用测试ID): ").strip()
    if not app_id:
        app_id = "test_app_id"
        print("使用测试 App ID")
    
    app_secret = input("请输入 App Secret (按Enter使用测试Secret): ").strip()
    if not app_secret:
        app_secret = "test_app_secret"
        print("使用测试 App Secret")
    
    app_token = input("请输入 App Token (按Enter跳过): ").strip()
    table_id = input("请输入 Table ID (按Enter跳过): ").strip()
    
    # 初始化 API 客户端
    api = FeishuBitableAPI(
        app_id=app_id,
        app_secret=app_secret,
        app_token=app_token if app_token else "test_app_token",
        table_id=table_id if table_id else "tbl_test"
    )
    
    print("\n" + "=" * 50)
    print("开始测试飞书 API 连接...")
    
    # 测试获取访问令牌
    print("\n1. 测试获取访问令牌...")
    if api.get_tenant_access_token():
        print("✅ 访问令牌测试通过")
    else:
        print("❌ 访问令牌测试失败")
        return
    
    # 如果有正确的配置，测试插入记录
    if app_token and app_token != "test_app_token" and table_id and table_id != "tbl_test":
        print("\n2. 测试插入记录到飞书表格...")
        
        # 创建测试数据
        test_data = create_sample_mbti_data()
        print(f"测试数据：{json.dumps(test_data, ensure_ascii=False, indent=2)}")
        
        success, record_id = api.insert_record(test_data)
        if success:
            print("✅ 记录插入测试通过")
        else:
            print("❌ 记录插入测试失败")
        
        # 测试列出记录
        print("\n3. 测试列出表格记录...")
        success, records = api.list_records(page_size=5)
        if success:
            print(f"✅ 成功获取 {len(records)} 条记录")
            for i, record in enumerate(records):
                print(f"\n记录 {i+1}:")
                print(f"  Record ID: {record.get('record_id')}")
                fields = record.get('fields', {})
                if fields:
                    for key, value in list(fields.items())[:3]:  # 只显示前3个字段
                        print(f"  {key}: {value}")
    else:
        print("\n⚠️  缺少 App Token 或 Table ID，跳过插入记录测试")
        print("请先在飞书中创建多维表格，然后更新配置信息")
    
    print("\n" + "=" * 50)
    print("🎯 配置指南：")
    print("1. 访问 https://open.feishu.cn/ 创建应用")
    print("2. 获取 App ID 和 App Secret")
    print("3. 在飞书中创建多维表格")
    print("4. 从表格 URL 获取 App Token")
    print("5. 通过 API 或开发者工具获取 Table ID")
    print("6. 将上述信息配置到前端应用中")
    print("\n✅ 测试完成！")

if __name__ == "__main__":
    try:
        main()
    except KeyboardInterrupt:
        print("\n\n用户中断，程序退出")
    except Exception as e:
        print(f"\n❌ 程序运行出错：{e}")