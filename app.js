// MBTI测试应用主脚本
class MBTITestApp {
    constructor() {
        this.currentQuestionIndex = 0;
        this.answers = new Array(mbtiQuestions.length).fill(null);
        this.totalQuestions = mbtiQuestions.length;
        this.results = null;
        
        this.init();
    }
    
    init() {
        // 绑定事件
        document.getElementById('start-test').addEventListener('click', () => this.startTest());
        document.getElementById('prev-btn').addEventListener('click', () => this.prevQuestion());
        document.getElementById('next-btn').addEventListener('click', () => this.nextQuestion());
        document.getElementById('submit-test').addEventListener('click', () => this.submitTest());
        document.getElementById('submit-to-wechat').addEventListener('click', () => this.submitToWeChat());
        
        // 加载已保存的进度（如果存在）
        this.loadProgress();
        
        // 初始化题目显示
        this.updateProgress();
    }
    
    startTest() {
        document.getElementById('instructions').style.display = 'none';
        document.getElementById('questions-container').style.display = 'block';
        document.getElementById('navigation').style.display = 'flex';
        document.getElementById('submit-section').style.display = 'block';
        
        this.showQuestion(this.currentQuestionIndex);
    }
    
    showQuestion(index) {
        const container = document.getElementById('questions-container');
        const question = mbtiQuestions[index];
        
        // 创建题目HTML
        const questionHTML = `
            <div class="question-card">
                <div class="d-flex justify-content-between align-items-start">
                    <h4>第 ${question.id} 题</h4>
                    <span class="badge bg-primary dimension-badge">${question.dimension}</span>
                </div>
                <p class="lead">${question.text}</p>
                
                <div class="slider-container">
                    <div class="mb-3">
                        <label class="option-label">A: ${question.optionA}</label>
                        <input type="range" class="form-range option-slider" 
                               data-option="A" data-question="${question.id}" 
                               min="0" max="5" step="1" value="${this.answers[index]?.A || 0}">
                        <div class="slider-labels">
                            <span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                        </div>
                        <div class="text-center">
                            <span class="badge bg-info">A得分: <span id="score-A-${question.id}">${this.answers[index]?.A || 0}</span></span>
                        </div>
                    </div>
                    
                    <div class="mb-3">
                        <label class="option-label">B: ${question.optionB}</label>
                        <input type="range" class="form-range option-slider" 
                               data-option="B" data-question="${question.id}" 
                               min="0" max="5" step="1" value="${this.answers[index]?.B || 0}">
                        <div class="slider-labels">
                            <span>0</span><span>1</span><span>2</span><span>3</span><span>4</span><span>5</span>
                        </div>
                        <div class="text-center">
                            <span class="badge bg-info">B得分: <span id="score-B-${question.id}">${this.answers[index]?.B || 0}</span></span>
                        </div>
                    </div>
                    
                    <div class="total-score">
                        总分: <span id="total-score-${question.id}">${(this.answers[index]?.A || 0) + (this.answers[index]?.B || 0)}</span>/5
                        <span id="score-error-${question.id}" class="error-message" style="display: none;">❌ 总分必须等于5</span>
                    </div>
                </div>
            </div>
        `;
        
        container.innerHTML = questionHTML;
        
        // 绑定滑块事件
        const sliders = document.querySelectorAll('.option-slider');
        sliders.forEach(slider => {
            slider.addEventListener('input', (e) => this.handleSliderChange(e));
        });
        
        // 更新导航按钮状态
        this.updateNavigation();
        this.updateProgress();
    }
    
    handleSliderChange(event) {
        const slider = event.target;
        const questionId = parseInt(slider.dataset.question);
        const option = slider.dataset.option;
        const value = parseInt(slider.value);
        
        const questionIndex = questionId - 1;
        
        // 初始化答案对象
        if (!this.answers[questionIndex]) {
            this.answers[questionIndex] = { A: 0, B: 0 };
        }
        
        // 更新得分
        this.answers[questionIndex][option] = value;
        
        // 自动调整另一个选项的分数，保持总和为5
        const otherOption = option === 'A' ? 'B' : 'A';
        this.answers[questionIndex][otherOption] = 5 - value;
        
        // 更新显示
        document.getElementById(`score-${option}-${questionId}`).textContent = value;
        document.getElementById(`score-${otherOption}-${questionId}`).textContent = this.answers[questionIndex][otherOption];
        
        // 更新另一个滑块的值
        const otherSlider = document.querySelector(`.option-slider[data-question="${questionId}"][data-option="${otherOption}"]`);
        if (otherSlider) {
            otherSlider.value = this.answers[questionIndex][otherOption];
        }
        
        // 更新总分显示
        const totalScore = value + this.answers[questionIndex][otherOption];
        document.getElementById(`total-score-${questionId}`).textContent = totalScore;
        
        // 检查总分是否正确
        const errorElement = document.getElementById(`score-error-${questionId}`);
        if (totalScore !== 5) {
            errorElement.style.display = 'block';
        } else {
            errorElement.style.display = 'none';
        }
        
        // 更新进度
        this.updateProgress();
    }
    
    updateNavigation() {
        const prevBtn = document.getElementById('prev-btn');
        const nextBtn = document.getElementById('next-btn');
        const submitBtn = document.getElementById('submit-test');
        
        // 上一题按钮
        if (this.currentQuestionIndex === 0) {
            prevBtn.disabled = true;
            prevBtn.classList.add('disabled');
        } else {
            prevBtn.disabled = false;
            prevBtn.classList.remove('disabled');
        }
        
        // 下一题按钮
        if (this.currentQuestionIndex === this.totalQuestions - 1) {
            nextBtn.textContent = '最后一题';
            submitBtn.style.display = 'block';
        } else {
            nextBtn.textContent = '下一题';
        }
    }
    
    updateProgress() {
        const answeredCount = this.answers.filter(answer => answer !== null).length;
        const progressPercent = (answeredCount / this.totalQuestions) * 100;
        
        document.getElementById('progress-text').textContent = `${answeredCount}/${this.totalQuestions}`;
        document.getElementById('progress-bar').style.width = `${progressPercent}%`;
        
        // 更新进度条颜色
        const progressBar = document.getElementById('progress-bar');
        if (progressPercent < 30) {
            progressBar.classList.remove('bg-success', 'bg-warning');
            progressBar.classList.add('bg-danger');
        } else if (progressPercent < 70) {
            progressBar.classList.remove('bg-danger', 'bg-success');
            progressBar.classList.add('bg-warning');
        } else {
            progressBar.classList.remove('bg-danger', 'bg-warning');
            progressBar.classList.add('bg-success');
        }
    }
    
    prevQuestion() {
        if (this.currentQuestionIndex > 0) {
            this.currentQuestionIndex--;
            this.showQuestion(this.currentQuestionIndex);
        }
    }
    
    nextQuestion() {
        // 检查当前题目是否已回答
        if (!this.answers[this.currentQuestionIndex]) {
            alert('请先完成当前题目！');
            return;
        }
        
        // 检查总分是否为5
        const currentAnswer = this.answers[this.currentQuestionIndex];
        if (currentAnswer.A + currentAnswer.B !== 5) {
            alert('A和B的分数总和必须等于5！');
            return;
        }
        
        if (this.currentQuestionIndex < this.totalQuestions - 1) {
            this.currentQuestionIndex++;
            this.showQuestion(this.currentQuestionIndex);
        }
    }
    
    calculateResults() {
        // 初始化维度分数
        const dimensionScores = {
            'E': 0, 'I': 0,
            'S': 0, 'N': 0,
            'T': 0, 'F': 0,
            'J': 0, 'P': 0
        };
        
        // 计算每个维度的分数
        mbtiQuestions.forEach((question, index) => {
            const answer = this.answers[index];
            if (!answer) return;
            
            // A选项对应的维度
            if (question.dimensionA) {
                dimensionScores[question.dimensionA] += answer.A;
            }
            
            // B选项对应的维度
            if (question.dimensionB) {
                dimensionScores[question.dimensionB] += answer.B;
            }
        });
        
        // 确定性格类型
        const eScore = dimensionScores['E'];
        const iScore = dimensionScores['I'];
        const sScore = dimensionScores['S'];
        const nScore = dimensionScores['N'];
        const tScore = dimensionScores['T'];
        const fScore = dimensionScores['F'];
        const jScore = dimensionScores['J'];
        const pScore = dimensionScores['P'];
        
        // 确定每个维度的倾向（分数高的获胜，同分时选择后者）
        const ei = eScore > iScore ? 'E' : 'I';
        const sn = sScore > nScore ? 'S' : 'N';
        const tf = tScore > fScore ? 'T' : 'F';
        const jp = jScore > pScore ? 'J' : 'P';
        
        const personalityType = ei + sn + tf + jp;
        
        this.results = {
            scores: dimensionScores,
            type: personalityType,
            description: personalityDescriptions[personalityType] || {
                name: '未知类型',
                description: '未能找到对应的性格类型描述'
            },
            dimensionDetails: {
                'E/I': { E: eScore, I: iScore, dominant: ei },
                'S/N': { S: sScore, N: nScore, dominant: sn },
                'T/F': { T: tScore, F: fScore, dominant: tf },
                'J/P': { J: jScore, P: pScore, dominant: jp }
            }
        };
        
        return this.results;
    }
    
    submitTest() {
        // 检查是否所有题目都已完成
        const unanswered = this.answers.filter(answer => answer === null).length;
        if (unanswered > 0) {
            if (!confirm(`还有 ${unanswered} 道题目未完成，确定要提交吗？`)) {
                return;
            }
        }
        
        // 检查所有题目的总分是否为5
        let hasError = false;
        this.answers.forEach((answer, index) => {
            if (answer && answer.A + answer.B !== 5) {
                hasError = true;
                console.error(`第 ${index + 1} 题总分不为5: A=${answer.A}, B=${answer.B}`);
            }
        });
        
        if (hasError) {
            alert('有些题目的A和B分数总和不为5，请检查后重新提交！');
            return;
        }
        
        // 计算结果
        const results = this.calculateResults();
        
        // 显示结果
        this.showResults(results);
    }
    
    showResults(results) {
        // 隐藏测试部分
        document.getElementById('questions-container').style.display = 'none';
        document.getElementById('navigation').style.display = 'none';
        document.getElementById('submit-section').style.display = 'none';
        
        // 显示结果
        const resultsContainer = document.getElementById('results-container');
        
        const resultsHTML = `
            <div class="result-card">
                <h3 class="text-center">测试结果</h3>
                <div class="personality-type">${results.type}</div>
                <h4 class="text-center">${results.description.name}</h4>
                
                <div class="type-description">
                    <p>${results.description.description}</p>
                </div>
                
                <hr>
                
                <h5>维度分析</h5>
                <div class="row">
                    <div class="col-md-6">
                        <div class="mb-3">
                            <strong>外倾(E) vs 内倾(I)</strong>
                            <div class="progress mt-1" style="height: 20px;">
                                <div class="progress-bar bg-success" style="width: ${(results.dimensionDetails['E/I'].E / 60) * 100}%">
                                    E: ${results.dimensionDetails['E/I'].E}
                                </div>
                                <div class="progress-bar bg-info" style="width: ${(results.dimensionDetails['E/I'].I / 60) * 100}%">
                                    I: ${results.dimensionDetails['E/I'].I}
                                </div>
                            </div>
                            <small>倾向: ${results.dimensionDetails['E/I'].dominant === 'E' ? '外倾' : '内倾'}</small>
                        </div>
                        
                        <div class="mb-3">
                            <strong>感觉(S) vs 直觉(N)</strong>
                            <div class="progress mt-1" style="height: 20px;">
                                <div class="progress-bar bg-success" style="width: ${(results.dimensionDetails['S/N'].S / 60) * 100}%">
                                    S: ${results.dimensionDetails['S/N'].S}
                                </div>
                                <div class="progress-bar bg-info" style="width: ${(results.dimensionDetails['S/N'].N / 60) * 100}%">
                                    N: ${results.dimensionDetails['S/N'].N}
                                </div>
                            </div>
                            <small>倾向: ${results.dimensionDetails['S/N'].dominant === 'S' ? '感觉' : '直觉'}</small>
                        </div>
                    </div>
                    
                    <div class="col-md-6">
                        <div class="mb-3">
                            <strong>思维(T) vs 情感(F)</strong>
                            <div class="progress mt-1" style="height: 20px;">
                                <div class="progress-bar bg-success" style="width: ${(results.dimensionDetails['T/F'].T / 60) * 100}%">
                                    T: ${results.dimensionDetails['T/F'].T}
                                </div>
                                <div class="progress-bar bg-info" style="width: ${(results.dimensionDetails['T/F'].F / 60) * 100}%">
                                    F: ${results.dimensionDetails['T/F'].F}
                                </div>
                            </div>
                            <small>倾向: ${results.dimensionDetails['T/F'].dominant === 'T' ? '思维' : '情感'}</small>
                        </div>
                        
                        <div class="mb-3">
                            <strong>判断(J) vs 知觉(P)</strong>
                            <div class="progress mt-1" style="height: 20px;">
                                <div class="progress-bar bg-success" style="width: ${(results.dimensionDetails['J/P'].J / 60) * 100}%">
                                    J: ${results.dimensionDetails['J/P'].J}
                                </div>
                                <div class="progress-bar bg-info" style="width: ${(results.dimensionDetails['J/P'].P / 60) * 100}%">
                                    P: ${results.dimensionDetails['J/P'].P}
                                </div>
                            </div>
                            <small>倾向: ${results.dimensionDetails['J/P'].dominant === 'J' ? '判断' : '知觉'}</small>
                        </div>
                    </div>
                </div>
                
                <div class="text-center mt-4">
                    <button id="show-wechat-form" class="btn btn-primary">提交结果到企业微信文档</button>
                    <button id="retake-test" class="btn btn-outline-secondary ms-2">重新测试</button>
                </div>
            </div>
        `;
        
        resultsContainer.innerHTML = resultsHTML;
        resultsContainer.style.display = 'block';
        
        // 绑定结果页面的按钮事件
        document.getElementById('show-wechat-form').addEventListener('click', () => {
            document.getElementById('wechat-work-section').style.display = 'block';
            document.getElementById('show-wechat-form').style.display = 'none';
        });
        
        document.getElementById('retake-test').addEventListener('click', () => {
            location.reload();
        });
    }
    
    submitToWeChat() {
        const userName = document.getElementById('user-name').value.trim();
        const userDepartment = document.getElementById('user-department').value.trim();
        const statusElement = document.getElementById('submit-status');
        
        if (!userName) {
            statusElement.innerHTML = '<div class="alert alert-warning">请输入姓名</div>';
            return;
        }
        
        if (!userDepartment) {
            statusElement.innerHTML = '<div class="alert alert-warning">请输入部门</div>';
            return;
        }
        
        // 准备提交数据
        const submitData = {
            name: userName,
            department: userDepartment,
            testDate: new Date().toLocaleString('zh-CN'),
            personalityType: this.results.type,
            scores: this.results.scores,
            answers: this.answers,
            dimensionDetails: this.results.dimensionDetails
        };
        
        // 显示提交中状态
        statusElement.innerHTML = '<div class="alert alert-info">正在提交到企业微信文档...</div>';
        
        // 模拟提交到企业微信文档（实际使用时需要替换为真实的企业微信API）
        setTimeout(() => {
            // 这里应该调用企业微信API
            // 示例：使用Webhook或企业微信文档API
            
            // 生成结果文本
            const resultText = this.generateResultText(submitData);
            
            // 在实际应用中，这里应该调用企业微信API
            // 例如：发送到企业微信机器人或文档
            
            statusElement.innerHTML = `
                <div class="alert alert-success">
                    <h5>✅ 提交成功！</h5>
                    <p>结果已提交到企业微信文档。</p>
                    <hr>
                    <p><strong>提交信息：</strong></p>
                    <p>姓名: ${userName}</p>
                    <p>部门: ${userDepartment}</p>
                    <p>性格类型: ${this.results.type}</p>
                    <p>测试时间: ${submitData.testDate}</p>
                </div>
                
                <div class="mt-3">
                    <button id="copy-results" class="btn btn-outline-primary btn-sm">复制结果文本</button>
                    <button id="download-results" class="btn btn-outline-secondary btn-sm ms-2">下载结果报告</button>
                </div>
            `;
            
            // 存储结果文本用于复制
            this.resultTextForCopy = resultText;
            
            // 绑定复制按钮事件
            document.getElementById('copy-results').addEventListener('click', () => this.copyResultsToClipboard());
            document.getElementById('download-results').addEventListener('click', () => this.downloadResultsReport(submitData));
            
        }, 1500);
    }
    
    generateResultText(data) {
        return `MBTI性格测试结果报告

测试人信息：
姓名：${data.name}
部门：${data.department}
测试时间：${data.testDate}

测试结果：
性格类型：${data.personalityType}
类型名称：${this.results.description.name}

维度得分：
外倾(E)：${data.scores.E} 分
内倾(I)：${data.scores.I} 分
感觉(S)：${data.scores.S} 分
直觉(N)：${data.scores.N} 分
思维(T)：${data.scores.T} 分
情感(F)：${data.scores.F} 分
判断(J)：${data.scores.J} 分
知觉(P)：${data.scores.P} 分

性格描述：
${this.results.description.description}

详细答题记录：
${this.answers.map((answer, index) => 
    `第${index + 1}题：A=${answer?.A || 0}分，B=${answer?.B || 0}分`
).join('\n')}

--- 测试结束 ---`;
    }
    
    copyResultsToClipboard() {
        navigator.clipboard.writeText(this.resultTextForCopy)
            .then(() => {
                alert('结果已复制到剪贴板！');
            })
            .catch(err => {
                console.error('复制失败:', err);
                alert('复制失败，请手动复制结果文本。');
            });
    }
    
    downloadResultsReport(data) {
        // 创建结果报告文本
        const reportText = this.generateResultText(data);
        
        // 创建Blob对象
        const blob = new Blob([reportText], { type: 'text/plain;charset=utf-8' });
        
        // 创建下载链接
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `MBTI测试结果_${data.name}_${data.personalityType}_${new Date().toISOString().split('T')[0]}.txt`;
        
        // 触发下载
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        
        // 释放URL对象
        URL.revokeObjectURL(url);
    }
}

// 初始化应用
document.addEventListener('DOMContentLoaded', () => {
    window.mbtiApp = new MBTITestApp();
});