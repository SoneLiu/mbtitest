#!/usr/bin/env python
# -*- coding: utf-8 -*-
"""
MBTI测试结果汇总工具
用于收集和分析学员的测试结果文件
"""

import json
import os
import pandas as pd
import numpy as np
from datetime import datetime
from collections import Counter
import argparse

def collect_results(input_folder='results/', output_file='mbti_results_summary.xlsx'):
    """
    收集并汇总所有测试结果
    """
    print("🔍 正在扫描结果文件...")
    
    # 确保输入文件夹存在
    if not os.path.exists(input_folder):
        print(f"❌ 文件夹 '{input_folder}' 不存在")
        print(f"请创建该文件夹，并将学员的测试结果文件（.json格式）放入其中")
        return None
    
    all_results = []
    processed_files = []
    error_files = []
    
    # 遍历结果文件夹
    for filename in os.listdir(input_folder):
        if filename.endswith('.json'):
            filepath = os.path.join(input_folder, filename)
            
            try:
                with open(filepath, 'r', encoding='utf-8') as f:
                    data = json.load(f)
                    
                    # 提取关键信息
                    user_info = data.get('userInfo', {})
                    results = data.get('results', {})
                    scores = results.get('scores', {})
                    dimension_details = results.get('dimensionDetails', {})
                    
                    result = {
                        '序号': len(all_results) + 1,
                        '姓名': user_info.get('name', '未知'),
                        '部门': user_info.get('department', '未知'),
                        '邮箱': user_info.get('email', ''),
                        '性格类型': results.get('type', '未知'),
                        '类型名称': results.get('description', {}).get('name', '未知'),
                        '测试时间': user_info.get('testDate', ''),
                        
                        # 维度得分
                        'E得分': scores.get('E', 0),
                        'I得分': scores.get('I', 0),
                        'S得分': scores.get('S', 0),
                        'N得分': scores.get('N', 0),
                        'T得分': scores.get('T', 0),
                        'F得分': scores.get('F', 0),
                        'J得分': scores.get('J', 0),
                        'P得分': scores.get('P', 0),
                        
                        # 维度倾向
                        'E/I倾向': dimension_details.get('E/I', {}).get('dominant', '未知'),
                        'S/N倾向': dimension_details.get('S/N', {}).get('dominant', '未知'),
                        'T/F倾向': dimension_details.get('T/F', {}).get('dominant', '未知'),
                        'J/P倾向': dimension_details.get('J/P', {}).get('dominant', '未知'),
                        
                        '文件名': filename,
                        '文件大小': f"{os.path.getsize(filepath) / 1024:.1f} KB",
                        '导入时间': datetime.now().strftime('%Y-%m-%d %H:%M:%S')
                    }
                    
                    all_results.append(result)
                    processed_files.append(filename)
                    
            except json.JSONDecodeError as e:
                error_msg = f"JSON格式错误: {e}"
                error_files.append((filename, error_msg))
                print(f"⚠️  文件 {filename}: {error_msg}")
            except Exception as e:
                error_msg = f"处理错误: {e}"
                error_files.append((filename, error_msg))
                print(f"⚠️  文件 {filename}: {error_msg}")
    
    # 输出处理结果
    print(f"\n📊 处理完成:")
    print(f"✅ 成功处理: {len(processed_files)} 个文件")
    print(f"❌ 处理失败: {len(error_files)} 个文件")
    
    if error_files:
        print("\n失败文件列表:")
        for filename, error in error_files:
            print(f"  {filename}: {error}")
    
    # 创建DataFrame
    if all_results:
        df = pd.DataFrame(all_results)
        
        # 保存为Excel
        excel_writer = pd.ExcelWriter(output_file, engine='openpyxl')
        
        # 主数据表
        df.to_excel(excel_writer, sheet_name='测试结果', index=False)
        
        # 生成统计报告
        stats_df = generate_statistics(df)
        stats_df.to_excel(excel_writer, sheet_name='统计报告', index=False)
        
        # 生成性格类型分布
        type_dist_df = generate_type_distribution(df)
        type_dist_df.to_excel(excel_writer, sheet_name='类型分布', index=False)
        
        # 生成部门分布
        dept_dist_df = generate_department_distribution(df)
        dept_dist_df.to_excel(excel_writer, sheet_name='部门分布', index=False)
        
        excel_writer.close()
        
        print(f"\n✅ 已成功汇总 {len(all_results)} 条记录")
        print(f"📁 结果文件: {output_file}")
        
        # 显示简要统计
        print_summary(df)
        
        return df
    else:
        print("❌ 未找到任何有效的结果文件")
        return None

def generate_statistics(df):
    """生成统计报告"""
    stats = []
    
    # 基本信息
    stats.append({'指标': '总测试人数', '数值': len(df), '说明': ''})
    stats.append({'指标': '测试时间段', '数值': f"{df['测试时间'].min()} 至 {df['测试时间'].max()}", '说明': ''})
    
    # 部门统计
    dept_count = df['部门'].nunique()
    stats.append({'指标': '参与部门数量', '数值': dept_count, '说明': ''})
    
    # 性格类型统计
    type_count = df['性格类型'].nunique()
    stats.append({'指标': '性格类型种类', '数值': type_count, '说明': ''})
    
    # 各维度平均得分
    dimensions = ['E得分', 'I得分', 'S得分', 'N得分', 'T得分', 'F得分', 'J得分', 'P得分']
    for dim in dimensions:
        avg_score = df[dim].mean()
        std_score = df[dim].std()
        stats.append({
            '指标': f'{dim}平均分',
            '数值': f'{avg_score:.1f}',
            '说明': f'标准差: {std_score:.1f}'
        })
    
    # 维度倾向统计
    tendencies = ['E/I倾向', 'S/N倾向', 'T/F倾向', 'J/P倾向']
    for tendency in tendencies:
        counts = df[tendency].value_counts()
        for value, count in counts.items():
            percentage = (count / len(df)) * 100
            stats.append({
                '指标': f'{tendency} - {value}',
                '数值': f'{count}人',
                '说明': f'{percentage:.1f}%'
            })
    
    return pd.DataFrame(stats)

def generate_type_distribution(df):
    """生成性格类型分布"""
    if '性格类型' not in df.columns:
        return pd.DataFrame()
    
    type_counts = df['性格类型'].value_counts().reset_index()
    type_counts.columns = ['性格类型', '人数']
    
    # 计算百分比
    type_counts['百分比'] = (type_counts['人数'] / len(df)) * 100
    type_counts['百分比'] = type_counts['百分比'].round(1)
    
    # 添加类型名称
    type_counts['类型名称'] = type_counts['性格类型'].apply(
        lambda x: personality_descriptions.get(x, {}).get('name', '未知')
    )
    
    # 排序
    type_counts = type_counts.sort_values('人数', ascending=False)
    
    return type_counts

def generate_department_distribution(df):
    """生成部门分布"""
    if '部门' not in df.columns:
        return pd.DataFrame()
    
    dept_counts = df['部门'].value_counts().reset_index()
    dept_counts.columns = ['部门', '人数']
    
    # 计算百分比
    dept_counts['百分比'] = (dept_counts['人数'] / len(df)) * 100
    dept_counts['百分比'] = dept_counts['百分比'].round(1)
    
    # 排序
    dept_counts = dept_counts.sort_values('人数', ascending=False)
    
    return dept_counts

def print_summary(df):
    """打印简要统计"""
    print("\n📈 简要统计报告:")
    print("=" * 60)
    print(f"总测试人数: {len(df)}")
    
    # 性格类型分布（前5名）
    if '性格类型' in df.columns:
        type_dist = df['性格类型'].value_counts()
        print(f"\n性格类型分布 (前{min(5, len(type_dist))}名):")
        for i, (type_name, count) in enumerate(type_dist.head(5).items()):
            percentage = (count / len(df)) * 100
            type_name_display = personality_descriptions.get(type_name, {}).get('name', type_name)
            print(f"  {i+1}. {type_name} ({type_name_display}): {count}人 ({percentage:.1f}%)")
    
    # 部门分布（前5名）
    if '部门' in df.columns:
        dept_dist = df['部门'].value_counts()
        print(f"\n部门分布 (前{min(5, len(dept_dist))}名):")
        for i, (dept, count) in enumerate(dept_dist.head(5).items()):
            percentage = (count / len(df)) * 100
            print(f"  {i+1}. {dept}: {count}人 ({percentage:.1f}%)")
    
    # 维度倾向统计
    print("\n维度倾向统计:")
    tendencies = ['E/I倾向', 'S/N倾向', 'T/F倾向', 'J/P倾向']
    tendency_names = {
        'E/I倾向': {'E': '外倾', 'I': '内倾'},
        'S/N倾向': {'S': '感觉', 'N': '直觉'},
        'T/F倾向': {'T': '思维', 'F': '情感'},
        'J/P倾向': {'J': '判断', 'P': '知觉'}
    }
    
    for tendency in tendencies:
        if tendency in df.columns:
            counts = df[tendency].value_counts()
            for value, count in counts.items():
                percentage = (count / len(df)) * 100
                value_name = tendency_names.get(tendency, {}).get(value, value)
                print(f"  {tendency.replace('倾向', '')}: {value_name} {count}人 ({percentage:.1f}%)")
    
    print("=" * 60)

def export_to_markdown(df, output_file='mbti_report.md'):
    """导出为Markdown报告"""
    if df is None or len(df) == 0:
        return
    
    with open(output_file, 'w', encoding='utf-8') as f:
        f.write("# MBTI测试结果分析报告\n\n")
        f.write(f"生成时间: {datetime.now().strftime('%Y年%m月%d日 %H:%M:%S')}\n\n")
        
        f.write("## 基本信息\n")
        f.write(f"- 总测试人数: {len(df)}人\n")
        f.write(f"- 测试时间段: {df['测试时间'].min()} 至 {df['测试时间'].max()}\n")
        f.write(f"- 参与部门数量: {df['部门'].nunique()}个\n\n")
        
        # 性格类型分布
        f.write("## 性格类型分布\n\n")
        type_dist = df['性格类型'].value_counts()
        for type_name, count in type_dist.items():
            percentage = (count / len(df)) * 100
            type_name_display = personality_descriptions.get(type_name, {}).get('name', type_name)
            f.write(f"- **{type_name}** ({type_name_display}): {count}人 ({percentage:.1f}%)\n")
        f.write("\n")
        
        # 部门分布
        f.write("## 部门分布\n\n")
        dept_dist = df['部门'].value_counts()
        for dept, count in dept_dist.items():
            percentage = (count / len(df)) * 100
            f.write(f"- **{dept}**: {count}人 ({percentage:.1f}%)\n")
        f.write("\n")
        
        # 维度分析
        f.write("## 维度倾向分析\n\n")
        tendencies = ['E/I倾向', 'S/N倾向', 'T/F倾向', 'J/P倾向']
        tendency_names = {
            'E/I倾向': {'E': '外倾', 'I': '内倾'},
            'S/N倾向': {'S': '感觉', 'N': '直觉'},
            'T/F倾向': {'T': '思维', 'F': '情感'},
            'J/P倾向': {'J': '判断', 'P': '知觉'}
        }
        
        for tendency in tendencies:
            if tendency in df.columns:
                counts = df[tendency].value_counts()
                f.write(f"### {tendency.replace('倾向', '')}\n")
                for value, count in counts.items():
                    percentage = (count / len(df)) * 100
                    value_name = tendency_names.get(tendency, {}).get(value, value)
                    f.write(f"- {value_name}: {count}人 ({percentage:.1f}%)\n")
                f.write("\n")
        
        # 详细数据表（前10条）
        f.write("## 详细测试记录（前10条）\n\n")
        f.write("| 序号 | 姓名 | 部门 | 性格类型 | 测试时间 |\n")
        f.write("|------|------|------|----------|----------|\n")
        for _, row in df.head(10).iterrows():
            f.write(f"| {row['序号']} | {row['姓名']} | {row['部门']} | {row['性格类型']} | {row['测试时间']} |\n")
    
    print(f"📄 Markdown报告已生成: {output_file}")

# 性格类型描述（与questions.js保持一致）
personality_descriptions = {
    "ISTJ": {"name": "物流师型", "description": "严肃、安静、通过专注和认真获得成功"},
    "ISFJ": {"name": "守护者型", "description": "安静、友善、负责、认真"},
    "INFJ": {"name": "提倡者型", "description": "寻求思想、关系、物质等之间的意义和联系"},
    "INTJ": {"name": "建筑师型", "description": "具有原创性的思想和强烈的内驱力"},
    "ISTP": {"name": "鉴赏家型", "description": "灵活、忍耐力强，是个安静的观察者"},
    "ISFP": {"name": "探险家型", "description": "安静、友好、敏感、和善"},
    "INFP": {"name": "调停者型", "description": "理想主义，对于自己的价值观非常忠诚"},
    "INTP": {"name": "逻辑学家型", "description": "对于感兴趣的事物寻求合理的解释"},
    "ESTP": {"name": "企业家型", "description": "灵活、忍耐力强，实际，注重结果"},
    "ESFP": {"name": "表演者型", "description": "外向、友好、接受力强"},
    "ENFP": {"name": "竞选者型", "description": "热情洋溢、富有想象力"},
    "ENTP": {"name": "辩论家型", "description": "反应快、睿智，有激励别人的能力"},
    "ESTJ": {"name": "总经理型", "description": "实际、现实主义。果断"},
    "ESFJ": {"name": "执政官型", "description": "热心肠、有责任心、合作"},
    "ENFJ": {"name": "主人公型", "description": "热情、为他人着想、易感应、有责任心"},
    "ENTJ": {"name": "指挥官型", "description": "坦诚、果断，有天生的领导能力"}
}

def main():
    """主函数"""
    parser = argparse.ArgumentParser(description='MBTI测试结果汇总工具')
    parser.add_argument('-i', '--input', default='results/', help='输入文件夹路径（默认: results/）')
    parser.add_argument('-o', '--output', default='mbti_results_summary.xlsx', help='输出Excel文件路径')
    parser.add_argument('-m', '--markdown', action='store_true', help='同时生成Markdown报告')
    parser.add_argument('--create-sample', action='store_true', help='创建示例结果文件')
    
    args = parser.parse_args()
    
    print("📊 MBTI测试结果汇总工具")
    print("=" * 60)
    
    if args.create_sample:
        create_sample_results()
        return
    
    # 确保输入文件夹存在
    if not os.path.exists(args.input):
        print(f"创建输入文件夹: {args.input}")
        os.makedirs(args.input, exist_ok=True)
        print(f"请将学员的测试结果文件（.json格式）放入 '{args.input}' 文件夹中")
        print("然后重新运行此工具")
        return
    
    # 收集和汇总结果
    df = collect_results(args.input, args.output)
    
    # 生成Markdown报告
    if args.markdown and df is not None:
        markdown_file = args.output.replace('.xlsx', '.md').replace('.xls', '.md')
        export_to_markdown(df, markdown_file)
    
    print("\n🎉 汇总完成！")
    print("=" * 60)
    print("使用方法总结:")
    print("1. 让学员完成测试并导出结果文件")
    print("2. 将结果文件放入 'results/' 文件夹")
    print("3. 运行此脚本: python collect_results.py")
    print("4. 查看生成的Excel文件进行数据分析")

def create_sample_results():
    """创建示例结果文件"""
    sample_data = {
        "userInfo": {
            "name": "张三",
            "department": "技术部",
            "email": "zhangsan@example.com",
            "testDate": "2026-03-26 15:30:00"
        },
        "results": {
            "type": "INTJ",
            "description": {
                "name": "建筑师型",
                "description": "具有原创性的思想和强烈的内驱力"
            },
            "scores": {
                "E": 25, "I": 35,
                "S": 28, "N": 32,
                "T": 30, "F": 30,
                "J": 33, "P": 27
            },
            "dimensionDetails": {
                "E/I": {"E": 25, "I": 35, "dominant": "I"},
                "S/N": {"S": 28, "N": 32, "dominant": "N"},
                "T/F": {"T": 30, "F": 30, "dominant": "F"},
                "J/P": {"J": 33, "P": 27, "dominant": "J"}
            }
        },
        "metadata": {
            "generatedBy": "MBTI测试系统",
            "version": "1.0",
            "exportDate": "2026-03-26T15:30:00.000Z"
        }
    }
    
    # 创建示例文件夹
    os.makedirs('sample_results', exist_ok=True)
    
    # 创建几个示例文件
    sample_users = [
        ("张三", "技术部", "INTJ"),
        ("李四", "市场部", "ENFP"),
        ("王五", "人力资源部", "ISFJ"),
        ("赵六", "销售部", "ESTJ"),
        ("钱七", "财务部", "ISTJ")
    ]
    
    for i, (name, dept, ptype) in enumerate(sample_users, 1):
        sample_data["userInfo"]["name"] = name
        sample_data["userInfo"]["department"] = dept
        sample_data["results"]["type"] = ptype
        sample_data["results"]["description"]["name"] = personality_descriptions.get(ptype, {}).get("name", "未知")
        
        filename = f"sample_results/测试结果_{name}_{ptype}.json"
        with open(filename, 'w', encoding='utf-8') as f:
            json.dump(sample_data, f, ensure_ascii=False, indent=2)
        
        print(f"✅ 创建示例文件: {filename}")
    
    print("\n📁 示例文件已创建在 'sample_results/' 文件夹中")
    print("你可以将这些文件复制到 'results/' 文件夹进行测试")

if __name__ == "__main__":
    main()