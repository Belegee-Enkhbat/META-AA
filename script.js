// Screen navigation
function showScreen(screenId) {
    // Hide all screens
    const screens = document.querySelectorAll('.screen');
    screens.forEach(screen => screen.classList.remove('active'));
    
    // Show selected screen
    const targetScreen = document.getElementById(screenId);
    if (targetScreen) {
        targetScreen.classList.add('active');
        window.scrollTo(0, 0);
    }
}

// Main Function Starters (called from HTML buttons)
function startFunction1() {
    startMediaOperationSupport();
}

function startFunction2() {
    startVariationProposal();
}

function startFunction3() {
    startMetaAAAgent();
}

// Main chat functionality
function sendMainMessage() {
    const input = document.getElementById('main-chat-input');
    const messagesContainer = document.getElementById('main-chat-messages');
    
    if (input.value.trim() === '') return;
    
    const userInput = input.value.trim();
    
    // Add user message
    addMessage('user', userInput);
    
    // Clear input
    input.value = '';
    
    // Route to appropriate AI response based on user input
    setTimeout(() => {
        routeUserInput(userInput);
    }, 500);
}

// Router function to call appropriate AI responses
function routeUserInput(userInput) {
    // Function 1 - Media Operation Support
    if (userInput.includes('最適化スコア')) {
        respondToOptimizationRequest();
    } else if (userInput.includes('アカウント') && userInput.includes('選択しました')) {
        respondToAccountSelection();
    } else if (userInput === '詳細を表示') {
        respondToDetailedView();
    } else if (userInput === '適用') {
        respondToApplyRecommendation();
    } else if (userInput === '却下') {
        respondToRejectRecommendation();
    }
    
    // Function 2 - Variation Proposal
    else if (userInput.includes('トレンド分析')) {
        respondToTrendAnalysisRequest();
    } else if (userInput.includes('lipstick') && userInput.includes('検索')) {
        respondToSearchKeyword();
    } else if (userInput.includes('広告カード') && userInput.includes('選択しました')) {
        respondToAdSelection();
    } else if (userInput === 'トレンド分析を開始します') {
        respondToStartAnalysis();
    } else if (userInput === 'はい、比較します') {
        respondToComparisonChoice();
    } else if (userInput === 'スキップします') {
        skipComparison();
    } else if (userInput.includes('を比較します')) {
        respondToUserAdSelection();
    }
    
    // Function 3 - Meta AA Agent
    else if (userInput.includes('クライアント') && userInput.includes('質問')) {
        respondToClientQuestion();
    } else if (userInput.includes('Shiseido') && userInput.includes('TrueLift')) {
        respondToShiseidoQuestion();
    } else if (userInput === 'はい、その分析でお願いします') {
        respondToAnalysisConfirmation();
    } else if (userInput === 'はい、正しいです') {
        respondToProductConfirmation();
    } else if (userInput === 'はい、推奨通りでお願いします') {
        respondToDataSourceConfirmation();
    } else if (userInput.includes('Rakuten') && userInput.includes('切り替え')) {
        respondToDatasetSwitch();
    } else if (userInput.includes('Yahoo') && userInput.includes('進めます')) {
        respondToYahooChoice();
    } else if (userInput === 'はい、開始してください') {
        respondToAnalysisStart();
    }
    
    // Banner Scoring
    else if (userInput.includes('バナー') && userInput.includes('スコアリング')) {
        respondToBannerScoring();
    } else if (userInput.includes('広告を分析してください')) {
        respondToBannerUpload();
    }
    
    // Default response for unrecognized input
    else {
        addMessage('bot', 'ご質問ありがとうございます。詳細を確認して、最適な提案をさせていただきます。');
    }
}

// Add message to chat
function addMessage(type, content, isHTML = false) {
    const messagesContainer = document.getElementById('main-chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${type}`;
    
    const avatar = type === 'bot' ? '🤖' : '👤';
    
    messageDiv.innerHTML = `
        <div class="message-avatar">${avatar}</div>
        <div class="message-content">
            ${isHTML ? content : `<p>${content}</p>`}
        </div>
    `;
    
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Simulate user typing and sending message
function simulateUserMessage(text, instant = false) {
    return new Promise((resolve) => {
        const input = document.getElementById('main-chat-input');
        if (!input) {
            addMessage('user', text);
            resolve();
            return;
        }
        
        // Clear input first
        input.value = '';
        
        if (instant) {
            // Instant message for button clicks
            addMessage('user', text);
            input.value = '';
            resolve();
            return;
        }
        
        // Simulate typing for regular messages
        let i = 0;
        const typingInterval = setInterval(() => {
            if (i < text.length) {
                input.value += text[i];
                i++;
            } else {
                clearInterval(typingInterval);
                
                // Brief pause then "send"
                setTimeout(() => {
                    addMessage('user', text);
                    input.value = '';
                    resolve();
                }, 300);
            }
        }, 50); // Typing speed
    });
}

// Banner Scoring Flow
function startBannerScoring() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = ''; // Clear chat
    
    // Wait for user to input: "バナー広告のスコアリングをお願いします"
}

function respondToBannerScoring() {
    addMessage('bot', 'かしこまりました。バナー広告のスコアリングを開始します。分析する広告のURLまたは画像をアップロードしてください。');
}

function respondToBannerUpload() {
    addMessage('bot', '画像を受け取りました。分析を開始します...', true);
    
    setTimeout(() => {
        showBannerAnalysis();
    }, 2000);
}

// Show banner analysis with scoring
function showBannerAnalysis() {
    const content = `
        <p><strong>✅ 分析が完了しました</strong></p>
        <div class="analysis-result">
            <div class="score-header">
                <h3>総合スコア</h3>
                <div class="score-big">72<span>/100</span></div>
            </div>
            
            <div class="score-breakdown">
                <h4>📊 詳細スコア</h4>
                <div class="score-item">
                    <div class="score-label">
                        <span class="score-icon">🎨</span>
                        <span>ビジュアルインパクト</span>
                    </div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: 85%"></div>
                        <span class="score-value">85/100</span>
                    </div>
                    <p class="score-reason">✓ 色使いが鮮やかで目を引く<br>✓ コントラストが適切</p>
                </div>
                
                <div class="score-item">
                    <div class="score-label">
                        <span class="score-icon">📝</span>
                        <span>メッセージの明確さ</span>
                    </div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: 65%"></div>
                        <span class="score-value">65/100</span>
                    </div>
                    <p class="score-reason">⚠ テキストが小さく読みにくい<br>⚠ メインメッセージが不明瞭</p>
                </div>
                
                <div class="score-item">
                    <div class="score-label">
                        <span class="score-icon">🎯</span>
                        <span>CTA（行動喚起）</span>
                    </div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: 70%"></div>
                        <span class="score-value">70/100</span>
                    </div>
                    <p class="score-reason">✓ CTAボタンが配置されている<br>⚠ ボタンの色が背景に埋もれている</p>
                </div>
                
                <div class="score-item">
                    <div class="score-label">
                        <span class="score-icon">📱</span>
                        <span>モバイル最適化</span>
                    </div>
                    <div class="score-bar">
                        <div class="score-fill" style="width: 68%"></div>
                        <span class="score-value">68/100</span>
                    </div>
                    <p class="score-reason">⚠ 小画面での視認性が低い<br>⚠ テキストサイズの調整が必要</p>
                </div>
            </div>
        </div>
    `;
    
    addMessage('bot', content, true);
    
    setTimeout(() => {
        showRecommendations();
    }, 2000);
}

// Show improvement recommendations
function showRecommendations() {
    const content = `
        <p><strong>💡 改善提案</strong></p>
        <p>スコアを向上させるための具体的な改善案をご提案します：</p>
        
        <div class="recommendations">
            <div class="recommendation-item">
                <div class="rec-header">
                    <span class="rec-number">1</span>
                    <span class="rec-title">メインテキストのサイズを拡大</span>
                    <span class="rec-impact">+8点</span>
                </div>
                <p class="rec-description">現在のフォントサイズ（14px）を20pxに拡大することで、視認性が大幅に向上します。特にモバイルデバイスでの可読性が改善されます。</p>
                <div class="rec-reasoning">
                    <strong>理由：</strong>
                    <ul>
                        <li>Meta推奨のフォントサイズは18px以上</li>
                        <li>競合他社の成功事例では平均20px使用</li>
                        <li>A/Bテストで20%のクリック率向上を確認</li>
                    </ul>
                </div>
                <div class="expand-button-container">
                    <button class="expand-details-btn" onclick="expandTextSizeRecommendation()">
                        詳細を表示 ▼
                    </button>
                </div>
                <div class="rec-actions">
                    <button class="apply-btn" onclick="applyRecommendation(1)">✓ 適用</button>
                    <button class="reject-btn" onclick="rejectRecommendation(1)">✗ 却下</button>
                </div>
            </div>
            
            <div class="recommendation-item">
                <div class="rec-header">
                    <span class="rec-number">2</span>
                    <span class="rec-title">CTAボタンの色を変更</span>
                    <span class="rec-impact">+6点</span>
                </div>
                <p class="rec-description">CTAボタンを現在の青色から、より目立つオレンジ色（#FF6B35）に変更します。背景とのコントラスト比が4.5:1以上になります。</p>
                <div class="rec-reasoning">
                    <strong>理由：</strong>
                    <ul>
                        <li>オレンジ色はアクションを促す色として効果的</li>
                        <li>背景色とのコントラストが不足（現在2.8:1）</li>
                        <li>WCAG 2.1アクセシビリティ基準を満たす必要</li>
                    </ul>
                </div>
                <div class="expand-button-container">
                    <button class="expand-details-btn" onclick="expandCTARecommendation()">
                        詳細を表示 ▼
                    </button>
                </div>
                <div class="rec-actions">
                    <button class="apply-btn" onclick="applyRecommendation(2)">✓ 適用</button>
                    <button class="reject-btn" onclick="rejectRecommendation(2)">✗ 却下</button>
                </div>
            </div>
            
            <div class="recommendation-item">
                <div class="rec-header">
                    <span class="rec-number">3</span>
                    <span class="rec-title">リール形式（9:16）に最適化</span>
                    <span class="rec-impact">+10点</span>
                </div>
                <p class="rec-description">現在の横長フォーマット（16:9）を縦型（9:16）に変更し、Instagram ReelsとFacebook Reelsに最適化します。</p>
                <div class="rec-reasoning">
                    <strong>理由：</strong>
                    <ul>
                        <li>リール配置でのCPMが平均30%低い</li>
                        <li>縦型動画のエンゲージメント率が2.5倍高い</li>
                        <li>Meta Ad Library APIデータで効果実証済み</li>
                    </ul>
                </div>
                <div class="expand-button-container">
                    <button class="expand-details-btn" onclick="expandReelsRecommendation()">
                        詳細を表示 ▼
                    </button>
                </div>
                <div class="rec-actions">
                    <button class="apply-btn" onclick="applyRecommendation(3)">✓ 適用</button>
                    <button class="reject-btn" onclick="rejectRecommendation(3)">✗ 却下</button>
                </div>
            </div>
            
            <div class="recommendation-item">
                <div class="rec-header">
                    <span class="rec-number">4</span>
                    <span class="rec-title">Advantage+ オーディエンス活用</span>
                    <span class="rec-impact">+8点</span>
                </div>
                <p class="rec-description">このクリエイティブでAdvantage+ オーディエンス機能を有効化し、AIによる自動最適化を実施します。</p>
                <div class="rec-reasoning">
                    <strong>理由：</strong>
                    <ul>
                        <li>類似キャンペーンでCPA 18%削減を達成</li>
                        <li>リーチが平均35%拡大</li>
                        <li>手動ターゲティングの制約を超えた配信が可能</li>
                    </ul>
                </div>
                <div class="expand-button-container">
                    <button class="expand-details-btn" onclick="expandAdvantageRecommendation()">
                        詳細を表示 ▼
                    </button>
                </div>
                <div class="rec-actions">
                    <button class="apply-btn" onclick="applyRecommendation(4)">✓ 適用</button>
                    <button class="reject-btn" onclick="rejectRecommendation(4)">✗ 却下</button>
                </div>
            </div>
        </div>
        
        <div class="bulk-actions">
            <button class="bulk-apply-btn" onclick="applyAllRecommendations()">🚀 すべての提案を適用</button>
            <button class="export-btn" onclick="exportReport()">📄 レポートをエクスポート</button>
        </div>
    `;
    
    addMessage('bot', content, true);
}

// Apply single recommendation
function applyRecommendation(number) {
    const recommendations = [
        'メインテキストのサイズを拡大',
        'CTAボタンの色を変更',
        'リール形式（9:16）に最適化',
        'Advantage+ オーディエンス活用'
    ];
    
    const content = `
        <p><strong>✅ 適用完了</strong></p>
        <p>「${recommendations[number-1]}」を適用しました。</p>
        <div class="apply-result">
            <p>📊 予測される改善:</p>
            <ul>
                <li>スコア: 72点 → ${72 + (number * 2)}点</li>
                <li>クリック率: +${10 + number * 3}%</li>
                <li>コンバージョン率: +${5 + number * 2}%</li>
            </ul>
            <p style="margin-top: 15px;">変更内容は広告マネージャーに反映されました。</p>
        </div>
    `;
    addMessage('bot', content, true);
}

function rejectRecommendation(number) {
    const recommendations = [
        'メインテキストのサイズを拡大',
        'CTAボタンの色を変更',
        'リール形式（9:16）に最適化',
        'Advantage+ オーディエンス活用'
    ];
    
    const content = `
        <p><strong>❌ 却下しました</strong></p>
        <p>「${recommendations[number-1]}」を却下しました。</p>
        <div class="reject-result">
            <p>💡 他の改善提案を確認することをお勧めします。</p>
        </div>
    `;
    addMessage('bot', content, true);
}

function expandAdvantageRecommendation() {
    // Find the recommendation item and replace its content
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const expandedContent = `
        <div class="rec-header">
            <span class="rec-number">4</span>
            <span class="rec-title">Advantage+ オーディエンス活用</span>
            <span class="rec-impact">+8点</span>
        </div>
        
        <div class="rec-description">
            <p>Advantage+ オーディエンスでは、パフォーマンスを改善できる可能性が高い場合、一部の設定に関して設定範囲を超えて広告が表示されます。引き続き、広告が表示される地域や最低年齢を制限することはできます。</p>
        </div>
        
        <div class="rec-items-list">
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="広告セット">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">広告セット</span>
                        <span class="rec-item-number">2</span>
                    </div>
                    <div class="rec-item-performance-type">成果の見込み</div>
                    <div class="rec-item-title">結果の単価を14.8%削減</div>
                    <div class="rec-item-subtitle">Metaのテスト結果に基づく</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewAdvantageItem(1)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyAdvantageItem(1)">適用</button>
                </div>
            </div>
            
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="広告セット">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">広告セット</span>
                        <span class="rec-item-number">2</span>
                    </div>
                    <div class="rec-item-performance-type">成果の見込み</div>
                    <div class="rec-item-title">結果の単価を14.8%削減</div>
                    <div class="rec-item-subtitle">Metaのテスト結果に基づく</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewAdvantageItem(2)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyAdvantageItem(2)">適用</button>
                </div>
            </div>
            
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="広告セット">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">広告セット</span>
                        <span class="rec-item-number">2</span>
                    </div>
                    <div class="rec-item-performance-type">成果の見込み</div>
                    <div class="rec-item-title">結果の単価を14.8%削減</div>
                    <div class="rec-item-subtitle">Metaのテスト結果に基づく</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewAdvantageItem(3)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyAdvantageItem(3)">適用</button>
                </div>
            </div>
            
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="広告セット">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">広告セット</span>
                        <span class="rec-item-number">1</span>
                    </div>
                    <div class="rec-item-performance-type">あなたのようなビジネスの成果</div>
                    <div class="rec-item-title">リンククリックの単価を25%削減</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewAdvantageItem(4)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyAdvantageItem(4)">適用</button>
                </div>
            </div>
            
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="広告セット">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">広告セット</span>
                        <span class="rec-item-number">3</span>
                    </div>
                    <div class="rec-item-performance-type">あなたのようなビジネスの成果</div>
                    <div class="rec-item-title">リンククリックの単価を25%削減</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewAdvantageItem(5)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyAdvantageItem(5)">適用</button>
                </div>
            </div>
            
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="広告セット">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">広告セット</span>
                        <span class="rec-item-number">2</span>
                    </div>
                    <div class="rec-item-performance-type">成果の見込み</div>
                    <div class="rec-item-title">結果の単価を14.8%削減</div>
                    <div class="rec-item-subtitle">Metaのテスト結果に基づく</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewAdvantageItem(6)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyAdvantageItem(6)">適用</button>
                </div>
            </div>
        </div>
        
        <div class="collapse-button-container">
            <button class="collapse-details-btn" onclick="collapseAdvantageRecommendation()">
                詳細を非表示 ▲
            </button>
        </div>
        
        <div class="rec-actions-detailed">
            <button class="apply-all-btn" onclick="applyAllAdvantage()">✓ 適用</button>
            <button class="reject-all-btn" onclick="rejectAllAdvantage()">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = expandedContent;
    recItem.classList.add('expanded');
}

function collapseAdvantageRecommendation() {
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const collapsedContent = `
        <div class="rec-header">
            <span class="rec-number">4</span>
            <span class="rec-title">Advantage+ オーディエンス活用</span>
            <span class="rec-impact">+8点</span>
        </div>
        <p class="rec-description">このクリエイティブでAdvantage+ オーディエンス機能を有効化し、AIによる自動最適化を実施します。</p>
        <div class="rec-reasoning">
            <strong>理由：</strong>
            <ul>
                <li>類似キャンペーンでCPA 18%削減を達成</li>
                <li>リーチが平均35%拡大</li>
                <li>手動ターゲティングの制約を超えた配信が可能</li>
            </ul>
        </div>
        <div class="expand-button-container">
            <button class="expand-details-btn" onclick="expandAdvantageRecommendation()">
                詳細を表示 ▼
            </button>
        </div>
        <div class="rec-actions">
            <button class="apply-btn" onclick="applyRecommendation(4)">✓ 適用</button>
            <button class="reject-btn" onclick="rejectRecommendation(4)">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = collapsedContent;
    recItem.classList.remove('expanded');
}

function previewAdvantageItem(itemNumber) {
    addMessage('bot', `📋 プレビュー: 広告セット ${itemNumber} の設定詳細を表示しています...`);
}

function applyAdvantageItem(itemNumber) {
    addMessage('bot', `✅ Advantage+ オーディエンス活用の広告セット ${itemNumber} の設定を適用しました。`);
}

function applyAllAdvantage() {
    addMessage('bot', '✅ Advantage+ オーディエンス活用のすべての設定を適用しました。');
}

function rejectAllAdvantage() {
    addMessage('bot', '❌ Advantage+ オーディエンス活用のすべての設定を却下しました。');
}

function expandTextSizeRecommendation() {
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const expandedContent = `
        <div class="rec-header">
            <span class="rec-number">1</span>
            <span class="rec-title">メインテキストのサイズを拡大</span>
            <span class="rec-impact">+8点</span>
        </div>
        
        <div class="rec-description">
            <p>現在のフォントサイズ（14px）を20pxに拡大することで、視認性が大幅に向上し、特にモバイルデバイスでの可読性が改善されます。</p>
        </div>
        
        <div class="rec-items-list">
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="テキスト設定">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">メインテキスト</span>
                        <span class="rec-item-number">1</span>
                    </div>
                    <div class="rec-item-performance-type">フォントサイズ最適化</div>
                    <div class="rec-item-title">14px → 20px に変更</div>
                    <div class="rec-item-subtitle">Meta推奨基準に準拠</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewTextItem(1)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyTextItem(1)">適用</button>
                </div>
            </div>
            
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="テキスト設定">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">サブテキスト</span>
                        <span class="rec-item-number">1</span>
                    </div>
                    <div class="rec-item-performance-type">フォントサイズ最適化</div>
                    <div class="rec-item-title">12px → 16px に変更</div>
                    <div class="rec-item-subtitle">可読性向上</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewTextItem(2)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyTextItem(2)">適用</button>
                </div>
            </div>
        </div>
        
        <div class="collapse-button-container">
            <button class="collapse-details-btn" onclick="collapseTextSizeRecommendation()">
                詳細を非表示 ▲
            </button>
        </div>
        
        <div class="rec-actions-detailed">
            <button class="apply-all-btn" onclick="applyAllText()">✓ 適用</button>
            <button class="reject-all-btn" onclick="rejectAllText()">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = expandedContent;
    recItem.classList.add('expanded');
}

function collapseTextSizeRecommendation() {
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const collapsedContent = `
        <div class="rec-header">
            <span class="rec-number">1</span>
            <span class="rec-title">メインテキストのサイズを拡大</span>
            <span class="rec-impact">+8点</span>
        </div>
        <p class="rec-description">現在のフォントサイズ（14px）を20pxに拡大することで、視認性が大幅に向上します。特にモバイルデバイスでの可読性が改善されます。</p>
        <div class="rec-reasoning">
            <strong>理由：</strong>
            <ul>
                <li>Meta推奨のフォントサイズは18px以上</li>
                <li>競合他社の成功事例では平均20px使用</li>
                <li>A/Bテストで20%のクリック率向上を確認</li>
            </ul>
        </div>
        <div class="expand-button-container">
            <button class="expand-details-btn" onclick="expandTextSizeRecommendation()">
                詳細を表示 ▼
            </button>
        </div>
        <div class="rec-actions">
            <button class="apply-btn" onclick="applyRecommendation(1)">✓ 適用</button>
            <button class="reject-btn" onclick="rejectRecommendation(1)">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = collapsedContent;
    recItem.classList.remove('expanded');
}

function expandCTARecommendation() {
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const expandedContent = `
        <div class="rec-header">
            <span class="rec-number">2</span>
            <span class="rec-title">CTAボタンの色を変更</span>
            <span class="rec-impact">+6点</span>
        </div>
        
        <div class="rec-description">
            <p>CTAボタンを現在の青色から、より目立つオレンジ色（#FF6B35）に変更し、背景とのコントラスト比を4.5:1以上にします。</p>
        </div>
        
        <div class="rec-items-list">
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iI0ZGNkIzNSIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="CTAボタン">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">CTAボタン</span>
                        <span class="rec-item-number">1</span>
                    </div>
                    <div class="rec-item-performance-type">色彩最適化</div>
                    <div class="rec-item-title">青色 → オレンジ色に変更</div>
                    <div class="rec-item-subtitle">コントラスト比4.5:1達成</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewCTAItem(1)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyCTAItem(1)">適用</button>
                </div>
            </div>
        </div>
        
        <div class="collapse-button-container">
            <button class="collapse-details-btn" onclick="collapseCTARecommendation()">
                詳細を非表示 ▲
            </button>
        </div>
        
        <div class="rec-actions-detailed">
            <button class="apply-all-btn" onclick="applyAllCTA()">✓ 適用</button>
            <button class="reject-all-btn" onclick="rejectAllCTA()">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = expandedContent;
    recItem.classList.add('expanded');
}

function expandReelsRecommendation() {
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const expandedContent = `
        <div class="rec-header">
            <span class="rec-number">3</span>
            <span class="rec-title">リール形式（9:16）に最適化</span>
            <span class="rec-impact">+10点</span>
        </div>
        
        <div class="rec-description">
            <p>現在の横長フォーマット（16:9）を縦型（9:16）に変更し、Instagram ReelsとFacebook Reelsに最適化します。</p>
        </div>
        
        <div class="rec-items-list">
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="動画フォーマット">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">動画フォーマット</span>
                        <span class="rec-item-number">1</span>
                    </div>
                    <div class="rec-item-performance-type">アスペクト比最適化</div>
                    <div class="rec-item-title">16:9 → 9:16 に変更</div>
                    <div class="rec-item-subtitle">Reels配信面対応</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewReelsItem(1)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyReelsItem(1)">適用</button>
                </div>
            </div>
            
            <div class="rec-item">
                <div class="rec-item-image">
                    <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="音声設定">
                </div>
                <div class="rec-item-content">
                    <div class="rec-item-header">
                        <span class="rec-item-type">音声設定</span>
                        <span class="rec-item-number">1</span>
                    </div>
                    <div class="rec-item-performance-type">音声最適化</div>
                    <div class="rec-item-title">音声付きフルスクリーン対応</div>
                    <div class="rec-item-subtitle">Reels推奨仕様</div>
                </div>
                <div class="rec-item-actions">
                    <button class="preview-btn" onclick="previewReelsItem(2)">プレビュー</button>
                    <button class="apply-item-btn" onclick="applyReelsItem(2)">適用</button>
                </div>
            </div>
        </div>
        
        <div class="collapse-button-container">
            <button class="collapse-details-btn" onclick="collapseReelsRecommendation()">
                詳細を非表示 ▲
            </button>
        </div>
        
        <div class="rec-actions-detailed">
            <button class="apply-all-btn" onclick="applyAllReels()">✓ 適用</button>
            <button class="reject-all-btn" onclick="rejectAllReels()">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = expandedContent;
    recItem.classList.add('expanded');
}

function collapseCTARecommendation() {
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const collapsedContent = `
        <div class="rec-header">
            <span class="rec-number">2</span>
            <span class="rec-title">CTAボタンの色を変更</span>
            <span class="rec-impact">+6点</span>
        </div>
        <p class="rec-description">CTAボタンを現在の青色から、より目立つオレンジ色（#FF6B35）に変更します。背景とのコントラスト比が4.5:1以上になります。</p>
        <div class="rec-reasoning">
            <strong>理由：</strong>
            <ul>
                <li>オレンジ色はアクションを促す色として効果的</li>
                <li>背景色とのコントラストが不足（現在2.8:1）</li>
                <li>WCAG 2.1アクセシビリティ基準を満たす必要</li>
            </ul>
        </div>
        <div class="expand-button-container">
            <button class="expand-details-btn" onclick="expandCTARecommendation()">
                詳細を表示 ▼
            </button>
        </div>
        <div class="rec-actions">
            <button class="apply-btn" onclick="applyRecommendation(2)">✓ 適用</button>
            <button class="reject-btn" onclick="rejectRecommendation(2)">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = collapsedContent;
    recItem.classList.remove('expanded');
}

function collapseReelsRecommendation() {
    const recItem = event.target.closest('.recommendation-item');
    if (!recItem) return;
    
    const collapsedContent = `
        <div class="rec-header">
            <span class="rec-number">3</span>
            <span class="rec-title">リール形式（9:16）に最適化</span>
            <span class="rec-impact">+10点</span>
        </div>
        <p class="rec-description">現在の横長フォーマット（16:9）を縦型（9:16）に変更し、Instagram ReelsとFacebook Reelsに最適化します。</p>
        <div class="rec-reasoning">
            <strong>理由：</strong>
            <ul>
                <li>リール配置でのCPMが平均30%低い</li>
                <li>縦型動画のエンゲージメント率が2.5倍高い</li>
                <li>Meta Ad Library APIデータで効果実証済み</li>
            </ul>
        </div>
        <div class="expand-button-container">
            <button class="expand-details-btn" onclick="expandReelsRecommendation()">
                詳細を表示 ▼
            </button>
        </div>
        <div class="rec-actions">
            <button class="apply-btn" onclick="applyRecommendation(3)">✓ 適用</button>
            <button class="reject-btn" onclick="rejectRecommendation(3)">✗ 却下</button>
        </div>
    `;
    
    recItem.innerHTML = collapsedContent;
    recItem.classList.remove('expanded');
}

// Helper functions for individual item actions
function previewTextItem(itemNumber) {
    addMessage('bot', `📋 テキストサイズ変更のプレビューを表示しています...`);
}

function applyTextItem(itemNumber) {
    addMessage('bot', `✅ メインテキストのサイズを拡大の設定 ${itemNumber} を適用しました。`);
}

function applyAllText() {
    addMessage('bot', '✅ メインテキストのサイズを拡大のすべての設定を適用しました。');
}

function rejectAllText() {
    addMessage('bot', '❌ メインテキストのサイズを拡大のすべての設定を却下しました。');
}

function previewCTAItem(itemNumber) {
    addMessage('bot', `📋 CTAボタン色変更のプレビューを表示しています...`);
}

function applyCTAItem(itemNumber) {
    addMessage('bot', `✅ CTAボタンの色を変更の設定 ${itemNumber} を適用しました。`);
}

function applyAllCTA() {
    addMessage('bot', '✅ CTAボタンの色を変更のすべての設定を適用しました。');
}

function rejectAllCTA() {
    addMessage('bot', '❌ CTAボタンの色を変更のすべての設定を却下しました。');
}

function previewReelsItem(itemNumber) {
    addMessage('bot', `📋 リール形式最適化のプレビューを表示しています...`);
}

function applyReelsItem(itemNumber) {
    addMessage('bot', `✅ リール形式（9:16）に最適化の設定 ${itemNumber} を適用しました。`);
}

function applyAllReels() {
    addMessage('bot', '✅ リール形式（9:16）に最適化のすべての設定を適用しました。');
}

function rejectAllReels() {
    addMessage('bot', '❌ リール形式（9:16）に最適化のすべての設定を却下しました。');
}

// Apply all recommendations
function applyAllRecommendations() {
    addMessage('user', 'すべての提案を一括適用します');
    
    setTimeout(() => {
        const content = `
            <p><strong>🎉 すべての提案を適用完了！</strong></p>
            <div class="final-result">
                <div class="score-comparison">
                    <div class="score-before">
                        <span class="label">適用前</span>
                        <span class="score">72点</span>
                    </div>
                    <div class="score-arrow">→</div>
                    <div class="score-after">
                        <span class="label">適用後（予測）</span>
                        <span class="score">94点</span>
                    </div>
                </div>
                
                <div class="improvement-summary">
                    <h4>📈 改善サマリー</h4>
                    <ul>
                        <li>✓ メインテキストサイズ: 14px → 20px</li>
                        <li>✓ CTAボタン色: #0066CC → #FF6B35</li>
                        <li>✓ アスペクト比: 16:9 → 9:16</li>
                        <li>✓ Advantage+ オーディエンス: 有効化</li>
                    </ul>
                </div>
                
                <div class="predicted-impact">
                    <h4>🎯 予測される効果</h4>
                    <div class="impact-grid">
                        <div class="impact-item">
                            <span class="impact-value">+32%</span>
                            <span class="impact-label">クリック率</span>
                        </div>
                        <div class="impact-item">
                            <span class="impact-value">+18%</span>
                            <span class="impact-label">コンバージョン率</span>
                        </div>
                        <div class="impact-item">
                            <span class="impact-value">-24%</span>
                            <span class="impact-label">CPA</span>
                        </div>
                        <div class="impact-item">
                            <span class="impact-value">+45%</span>
                            <span class="impact-label">ROI</span>
                        </div>
                    </div>
                </div>
                
                <p style="margin-top: 20px; padding: 15px; background: #e8f5e9; border-radius: 8px;">
                    💡 <strong>次のステップ:</strong> 変更内容は広告マネージャーに保存されました。配信を開始して、実際のパフォーマンスを確認しましょう。
                </p>
            </div>
        `;
        addMessage('bot', content, true);
        
        // Ask about next steps after a delay
        setTimeout(() => {
            askAboutCampaignLaunch();
        }, 2000);
    }, 1500);
}

// Ask about campaign launch
function askAboutCampaignLaunch() {
    const content = `
        <p>キャンペーンの準備が整いました。次はどうしますか？</p>
        <div class="quick-actions" style="margin-top: 15px;">
            <button class="quick-action-btn" onclick="launchCampaign()">🚀 キャンペーンを配信開始</button>
            <button class="quick-action-btn" onclick="scheduleForLater()">📅 配信スケジュールを設定</button>
        </div>
    `;
    addMessage('bot', content, true);
}

// Launch campaign
function launchCampaign() {
    addMessage('user', 'キャンペーンを配信開始します');
    
    setTimeout(() => {
        addMessage('bot', '✅ キャンペーンの配信を開始しました！\n\n配信期間: 2025年11月14日 - 2025年12月14日（30日間）\n予算: ¥500,000\nターゲット: 最適化されたオーディエンス');
    }, 1000);
    
    setTimeout(() => {
        const content = `
            <p>キャンペーンが実行中です。リアルタイムでパフォーマンスをモニタリングできます。</p>
            <div class="campaign-status">
                <div class="status-item">
                    <span class="status-label">ステータス</span>
                    <span class="status-value active">🟢 配信中</span>
                </div>
                <div class="status-item">
                    <span class="status-label">経過時間</span>
                    <span class="status-value">2時間</span>
                </div>
                <div class="status-item">
                    <span class="status-label">インプレッション</span>
                    <span class="status-value">12,450</span>
                </div>
                <div class="status-item">
                    <span class="status-label">クリック数</span>
                    <span class="status-value">892</span>
                </div>
            </div>
        `;
        addMessage('bot', content, true);
    }, 2500);
    
    setTimeout(() => {
        simulateCampaignEnd();
    }, 4000);
}

// Simulate campaign end
function simulateCampaignEnd() {
    const content = `
        <p>⏰ <strong>キャンペーンシミュレーション</strong></p>
        <p>デモのため、キャンペーンが終了したとします...</p>
        <div class="simulation-box">
            <p>📊 30日間のキャンペーンが完了しました</p>
            <p style="margin-top: 10px;">キャンペーンの効果を測定するために、TrueLift分析を実行しますか？</p>
            <button class="quick-action-btn" style="margin-top: 15px; width: 100%;" onclick="transitionToTrueLift()">
                📈 TrueLift分析を開始
            </button>
        </div>
    `;
    addMessage('bot', content, true);
}

// Transition to TrueLift analysis
function transitionToTrueLift() {
    addMessage('user', 'キャンペーンが終了したので、TrueLift分析を実行してください');
    
    setTimeout(() => {
        addMessage('bot', 'かしこまりました。キャンペーンの効果測定を開始します。');
    }, 800);
    
    setTimeout(() => {
        addMessage('bot', 'Thank you for requesting a TrueLift Analysis. **Meta Advanced Analytics (Meta AA)** のクリーンルームに接続し、分析ジョブを実行します。');
    }, 2000);
    
    setTimeout(() => {
        addMessage('bot', 'これにはTVCM、来店データ、クライアントの1st Party購買データがすべて含まれます... (シミュレーション)');
    }, 3500);
    
    setTimeout(() => {
        const content = `
            <div class="data-connection">
                <h4>🔗 データソース接続中</h4>
                <div class="connection-item">
                    <span class="connection-icon">📺</span>
                    <span class="connection-label">STADIA (TV CM データ)</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">🏪</span>
                    <span class="connection-label">来店データ (In-store Visit)</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">🛒</span>
                    <span class="connection-label">1st Party 購買データ (Tobiras)</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">📱</span>
                    <span class="connection-label">Meta デジタル広告データ</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">🌐</span>
                    <span class="connection-label">ウェブサイト訪問データ</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
            </div>
        `;
        addMessage('bot', content, true);
    }, 5000);
    
    setTimeout(() => {
        addMessage('bot', '📊 Meta Advanced Analytics でTrueLift分析を実行中...');
    }, 6500);
    
    setTimeout(() => {
        showTrueLiftResults();
    }, 8500);
}

// Schedule for later
function scheduleForLater() {
    addMessage('user', '配信スケジュールを設定します');
    
    setTimeout(() => {
        addMessage('bot', '📅 配信スケジュール設定機能は現在開発中です。\n\nデモを続けるため、キャンペーンを即座に開始することもできます。');
    }, 1000);
}

// Export report
function exportReport() {
    addMessage('user', 'レポートをエクスポートします');
    
    setTimeout(() => {
        addMessage('bot', '📄 レポートを生成しました。PDFファイルとしてダウンロードが開始されます。\n\nレポートには以下が含まれます：\n• スコアリング結果\n• 改善提案の詳細\n• 予測される効果\n• 適用履歴');
        
        // Simulate download
        setTimeout(() => {
            alert('レポート「banner_analysis_report_20251114.pdf」のダウンロードを開始しました。');
        }, 500);
    }, 1000);
}

// Other flow starters
function startCampaignOptimization() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    addMessage('user', 'キャンペーン最適化をお願いします');
    setTimeout(() => {
        addMessage('bot', 'キャンペーン最適化機能は現在開発中です。バナースコアリング機能をお試しください。');
    }, 800);
}

// TrueLift Analysis Flow
function startTrueLiftAnalysis() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    
    addMessage('user', 'キャンペーンが終了したので、TrueLift分析をお願いします');
    
    setTimeout(() => {
        addMessage('bot', 'Thank you for requesting a TrueLift Analysis. **Meta Advanced Analytics (Meta AA)** のクリーンルームに接続し、分析ジョブを実行します。');
    }, 1000);
    
    setTimeout(() => {
        addMessage('bot', 'これにはTVCM、来店データ、クライアントの1st Party購買データがすべて含まれます... (シミュレーション)');
    }, 2500);
    
    setTimeout(() => {
        const content = `
            <div class="data-connection">
                <h4>🔗 データソース接続中</h4>
                <div class="connection-item">
                    <span class="connection-icon">📺</span>
                    <span class="connection-label">STADIA (TV CM データ)</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">🏪</span>
                    <span class="connection-label">来店データ (In-store Visit)</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">🛒</span>
                    <span class="connection-label">1st Party 購買データ (Tobiras)</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">📱</span>
                    <span class="connection-label">Meta デジタル広告データ</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
                <div class="connection-item">
                    <span class="connection-icon">🌐</span>
                    <span class="connection-label">ウェブサイト訪問データ</span>
                    <span class="connection-status">✓ 接続完了</span>
                </div>
            </div>
        `;
        addMessage('bot', content, true);
    }, 4000);
    
    setTimeout(() => {
        addMessage('bot', '📊 Meta Advanced Analytics でTrueLift分析を実行中...');
    }, 5500);
    
    setTimeout(() => {
        showTrueLiftResults();
    }, 7500);
}

// Show TrueLift Analysis Results
function showTrueLiftResults() {
    const content = `
        <div class="truelift-header">
            <h3>Meta AA</h3>
            <h2>TrueLift分析が完了しました。</h2>
        </div>
        
        <div class="truelift-results">
            <div class="lift-summary">
                <div class="lift-item primary">
                    <span class="lift-label">全体リフト:</span>
                    <span class="lift-value">15.2%</span>
                    <p class="lift-description">広告接触者は非接触者と比較し、購買率が <strong>15.2%</strong> 向上しました。</p>
                    <div class="lift-reasoning">
                        <strong>📊 分析根拠:</strong>
                        <ul>
                            <li>サンプルサイズ: 接触群 125,430人 / 非接触群 128,950人</li>
                            <li>統計的有意性: p < 0.001 (99.9%信頼区間)</li>
                            <li>分析期間: キャンペーン終了後30日間</li>
                            <li>購買データソース: Tobiras 1st Party データ + Meta Person ID連携</li>
                        </ul>
                    </div>
                </div>
                
                <div class="lift-item highlight">
                    <span class="lift-label">最強セグメント:</span>
                    <span class="lift-value">23.1%</span>
                    <p class="lift-description">'Women 35-44' は <strong>23.1%</strong> のリフトを示し、最も貢献度が高いことが判明しました。</p>
                    <div class="lift-reasoning">
                        <strong>📊 分析根拠:</strong>
                        <ul>
                            <li>セグメント別リフト分析により特定</li>
                            <li>購買転換率: 接触群 8.7% vs 非接触群 7.1%</li>
                            <li>平均購買額: 接触群 ¥12,450 vs 非接触群 ¥10,200</li>
                            <li>リピート購買率: 接触群で28%高い</li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div class="segment-chart">
                <h4>📈 セグメント別リフト分析</h4>
                <div class="chart-container">
                    <div class="chart-bar-group">
                        <div class="chart-label">Women 35-44</div>
                        <div class="chart-bar-wrapper">
                            <div class="chart-bar" style="width: 92%; background: linear-gradient(90deg, #4caf50, #66bb6a);">
                                <span class="chart-value">23.1%</span>
                            </div>
                        </div>
                    </div>
                    <div class="chart-bar-group">
                        <div class="chart-label">Women 25-34</div>
                        <div class="chart-bar-wrapper">
                            <div class="chart-bar" style="width: 76%; background: linear-gradient(90deg, #66bb6a, #81c784);">
                                <span class="chart-value">19.2%</span>
                            </div>
                        </div>
                    </div>
                    <div class="chart-bar-group">
                        <div class="chart-label">Men 35-44</div>
                        <div class="chart-bar-wrapper">
                            <div class="chart-bar" style="width: 60%; background: linear-gradient(90deg, #81c784, #a5d6a7);">
                                <span class="chart-value">15.1%</span>
                            </div>
                        </div>
                    </div>
                    <div class="chart-bar-group">
                        <div class="chart-label">Women 45-54</div>
                        <div class="chart-bar-wrapper">
                            <div class="chart-bar" style="width: 52%; background: linear-gradient(90deg, #a5d6a7, #c8e6c9);">
                                <span class="chart-value">13.1%</span>
                            </div>
                        </div>
                    </div>
                    <div class="chart-bar-group">
                        <div class="chart-label">Men 25-34</div>
                        <div class="chart-bar-wrapper">
                            <div class="chart-bar" style="width: 44%; background: linear-gradient(90deg, #c8e6c9, #e8f5e9);">
                                <span class="chart-value">11.0%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="channel-contribution">
                <h4>📺 チャネル別貢献度分析</h4>
                <div class="contribution-grid">
                    <div class="contribution-item">
                        <div class="contribution-icon">📱</div>
                        <div class="contribution-label">Meta Digital Ads</div>
                        <div class="contribution-value">42%</div>
                        <div class="contribution-detail">購買への直接貢献度が最も高い</div>
                    </div>
                    <div class="contribution-item">
                        <div class="contribution-icon">📺</div>
                        <div class="contribution-label">TV CM (STADIA)</div>
                        <div class="contribution-value">28%</div>
                        <div class="contribution-detail">ブランド認知向上に寄与</div>
                    </div>
                    <div class="contribution-item">
                        <div class="contribution-icon">🏪</div>
                        <div class="contribution-label">Store Visit</div>
                        <div class="contribution-value">18%</div>
                        <div class="contribution-detail">オフライン購買を促進</div>
                    </div>
                    <div class="contribution-item">
                        <div class="contribution-icon">🌐</div>
                        <div class="contribution-label">Website</div>
                        <div class="contribution-value">12%</div>
                        <div class="contribution-detail">情報収集段階で影響</div>
                    </div>
                </div>
                <div class="contribution-reasoning">
                    <strong>📊 分析手法:</strong>
                    <p>Meta Advanced Analyticsのマルチタッチアトリビューションモデルを使用。Facebook Person IDベースで、オンライン・オフライン統合した世界最大級のシングルソースパネルデータにより、各チャネルの真の貢献度を測定。</p>
                </div>
            </div>
            
            <div class="recommendation-box">
                <h4>💡 次の最適化のために、このセグメントへの投資を強化することを推奨します。</h4>
                <div class="next-actions">
                    <button class="action-button primary" onclick="optimizeForSegment()">
                        🎯 Women 35-44 セグメントに最適化
                    </button>
                    <button class="action-button secondary" onclick="exportTrueLiftReport()">
                        📄 詳細レポートをエクスポート
                    </button>
                    <button class="action-button secondary" onclick="createNextCampaign()">
                        🚀 次回キャンペーンを作成
                    </button>
                </div>
            </div>
        </div>
    `;
    
    addMessage('bot', content, true);
}

// Optimize for best segment
function optimizeForSegment() {
    addMessage('user', 'Women 35-44 セグメントに最適化したキャンペーンを作成します');
    
    setTimeout(() => {
        const content = `
            <p><strong>✅ 最適化設定を適用しました</strong></p>
            <div class="optimization-result">
                <h4>🎯 新規キャンペーン設定</h4>
                <ul>
                    <li><strong>ターゲット:</strong> Women 35-44 (優先配信)</li>
                    <li><strong>予算配分:</strong> このセグメントに60%集中投下</li>
                    <li><strong>クリエイティブ:</strong> このセグメント向けにカスタマイズ</li>
                    <li><strong>配信時間:</strong> エンゲージメントが高い時間帯に最適化</li>
                    <li><strong>Advantage+ オーディエンス:</strong> 有効化（類似拡張）</li>
                </ul>
                
                <div class="predicted-performance">
                    <h4>📈 予測パフォーマンス</h4>
                    <div class="performance-grid">
                        <div class="performance-item">
                            <span class="perf-label">予測リフト</span>
                            <span class="perf-value">+28%</span>
                        </div>
                        <div class="performance-item">
                            <span class="perf-label">予測ROAS</span>
                            <span class="perf-value">3.8x</span>
                        </div>
                        <div class="performance-item">
                            <span class="perf-label">CPA削減</span>
                            <span class="perf-value">-32%</span>
                        </div>
                        <div class="performance-item">
                            <span class="perf-label">購買転換率</span>
                            <span class="perf-value">+45%</span>
                        </div>
                    </div>
                </div>
                
                <p style="margin-top: 20px; padding: 15px; background: #e3f2fd; border-radius: 8px;">
                    💡 TrueLift分析の結果に基づき、最も効果的なセグメントに最適化されたキャンペーンが準備できました。
                </p>
            </div>
        `;
        addMessage('bot', content, true);
    }, 1500);
}

// Export TrueLift report
function exportTrueLiftReport() {
    addMessage('user', 'TrueLift分析の詳細レポートをエクスポートします');
    
    setTimeout(() => {
        addMessage('bot', '📄 TrueLift分析レポートを生成しました。\n\nレポートには以下が含まれます：\n• 全体リフト分析\n• セグメント別詳細分析\n• チャネル別貢献度\n• 統計的有意性検証\n• 最適化推奨事項\n• 生データ（匿名化済み）');
        
        setTimeout(() => {
            alert('レポート「TrueLift_Analysis_Report_20251114.pdf」のダウンロードを開始しました。');
        }, 500);
    }, 1000);
}

// Create next campaign
function createNextCampaign() {
    addMessage('user', '分析結果を基に次回キャンペーンを作成します');
    
    setTimeout(() => {
        addMessage('bot', '🚀 次回キャンペーンの作成を開始します。TrueLift分析の知見を活用して、最適な設定を自動適用します。\n\nキャンペーン作成機能は現在開発中です。');
    }, 1000);
}

function startCreativeRecommendation() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    addMessage('user', 'クリエイティブ提案をお願いします');
    setTimeout(() => {
        addMessage('bot', 'クリエイティブ提案機能は現在開発中です。他の機能をお試しください。');
    }, 800);
}

function startCampaignOptimization() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    addMessage('user', '次回キャンペーン最適化をお願いします');
    setTimeout(() => {
        addMessage('bot', '次回キャンペーン最適化機能は現在開発中です。TrueLift分析をお試しください。');
    }, 800);
}

// Journey chat functionality
function sendJourneyMessage() {
    const input = document.getElementById('journey-input');
    const messagesContainer = document.getElementById('journey-messages');
    
    if (input.value.trim() === '') return;
    
    // Add user message
    const userMessage = document.createElement('div');
    userMessage.className = 'message user';
    userMessage.innerHTML = `<p>${input.value}</p>`;
    messagesContainer.appendChild(userMessage);
    
    // Clear input
    const userText = input.value;
    input.value = '';
    
    // Simulate bot response
    setTimeout(() => {
        const botMessage = document.createElement('div');
        botMessage.className = 'message bot';
        
        // Simple response logic
        if (userText.includes('スコア') || userText.includes('score')) {
            botMessage.innerHTML = `<p>現在の最適化スコアは59ポイントです。スコアを向上させるために、以下の推奨項目を確認してください：</p>
                <ul style="margin-top: 10px; margin-left: 20px;">
                    <li>キャンペーン設定の最適化</li>
                    <li>ターゲティングの改善</li>
                    <li>広告クリエイティブの更新</li>
                </ul>`;
        } else if (userText.includes('キャンペーン') || userText.includes('campaign')) {
            botMessage.innerHTML = `<p>キャンペーンの設定についてサポートいたします。Meta Support Postを確認し、パフォーマンスを向上させる方法をご提案します。</p>`;
        } else {
            botMessage.innerHTML = `<p>ご質問ありがとうございます。Meta広告の最適化について、具体的にどのような点でサポートが必要でしょうか？</p>`;
        }
        
        messagesContainer.appendChild(botMessage);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }, 1000);
    
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Allow Enter key to send message
document.addEventListener('DOMContentLoaded', function() {
    const journeyInput = document.getElementById('journey-input');
    if (journeyInput) {
        journeyInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendJourneyMessage();
            }
        });
    }
    
    // Add some initial bot messages to variation screen
    const variationMessages = document.getElementById('variation-messages');
    if (variationMessages) {
        setTimeout(() => {
            const msg = document.createElement('div');
            msg.className = 'message bot';
            msg.innerHTML = `<span class="icon">💡</span><p>広告ライブラリから類似の成功事例を分析しています...</p>`;
            variationMessages.appendChild(msg);
        }, 500);
    }
    
    // Add initial messages to measurement screen
    const measurementMessages = document.getElementById('measurement-messages');
    if (measurementMessages) {
        // Messages are already in HTML
    }
});

// Simulate API button click
function handleAPIAccess() {
    alert('Meta Ad Library APIに接続しています...\n\n広告ライブラリのデータを取得中です。');
}

// Add click handler for API button
document.addEventListener('DOMContentLoaded', function() {
    const apiBtn = document.querySelector('.api-btn');
    if (apiBtn) {
        apiBtn.addEventListener('click', handleAPIAccess);
    }
});

// Simulate score refresh
function refreshScore() {
    const scoreNumber = document.querySelector('.score-number');
    if (scoreNumber) {
        const currentScore = parseInt(scoreNumber.textContent);
        const newScore = Math.min(100, currentScore + Math.floor(Math.random() * 10) + 1);
        
        scoreNumber.style.opacity = '0.5';
        setTimeout(() => {
            scoreNumber.textContent = newScore;
            scoreNumber.style.opacity = '1';
            
            // Update circle color based on score
            const circle = document.querySelector('.score-circle');
            if (newScore >= 80) {
                circle.style.borderColor = '#4caf50';
                scoreNumber.style.color = '#4caf50';
            } else if (newScore >= 60) {
                circle.style.borderColor = '#ff9800';
                scoreNumber.style.color = '#ff9800';
            } else {
                circle.style.borderColor = '#f44336';
                scoreNumber.style.color = '#f44336';
            }
        }, 500);
    }
}

// Add click handler for refresh button
document.addEventListener('DOMContentLoaded', function() {
    const refreshBtn = document.querySelector('.refresh-btn');
    if (refreshBtn) {
        refreshBtn.addEventListener('click', refreshScore);
    }
});

// Action button handlers (thumbs up/down)
document.addEventListener('DOMContentLoaded', function() {
    const actionButtons = document.querySelectorAll('.action-btn');
    actionButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const emoji = this.textContent;
            if (emoji === '👍') {
                alert('フィードバックありがとうございます！この提案を保存しました。');
            } else {
                alert('フィードバックありがとうございます！別の提案を生成します。');
            }
        });
    });
});

// Smooth scroll to top when changing screens
function smoothScrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Add animation when showing screens
const originalShowScreen = showScreen;
showScreen = function(screenId) {
    originalShowScreen(screenId);
    smoothScrollToTop();
    
    // Load recommendations when journey screen is shown
    if (screenId === 'journey-screen') {
        loadRecommendations();
    }
};

// Load recommendations from API data
function loadRecommendations() {
    const container = document.getElementById('recommendations-container');
    if (!container || container.children.length > 0) return; // Already loaded
    
    // Show top 4 recommendations
    const topRecommendations = metaAPIData.recommendations.slice(0, 4);
    
    topRecommendations.forEach((rec, index) => {
        const recCard = document.createElement('div');
        recCard.className = 'recommendation-card';
        recCard.innerHTML = `
            <div class="rec-header">
                <span class="rec-icon">${getRecommendationIcon(rec.type)}</span>
                <span class="rec-type">${recommendationTypeLabels[rec.type] || rec.type}</span>
                <span class="rec-badge">+${rec.opportunity_score_lift}</span>
            </div>
            <div class="rec-lift">${rec.lift_estimate}</div>
            <div class="rec-body">${rec.body}</div>
            <div class="rec-actions">
                <button class="rec-apply-btn" onclick="applyRecommendation(${index})">適用</button>
                <button class="rec-reject-btn" onclick="rejectRecommendation(${index})">却下</button>
            </div>
        `;
        container.appendChild(recCard);
    });
}

// Apply recommendation
function applyRecommendation(index) {
    const rec = metaAPIData.recommendations[index];
    alert(`推奨アクションを適用しました:\n\n${rec.lift_estimate}\n\n最適化スコアが更新されます...`);
    
    // Simulate score increase
    setTimeout(() => {
        refreshScore();
    }, 500);
}

// Load Ad Library data
function loadAdLibraryData() {
    const container = document.getElementById('ad-library-container');
    if (!container) return;
    
    container.innerHTML = '<div class="loading">広告データを読み込み中...</div>';
    
    // Simulate API call delay
    setTimeout(() => {
        container.innerHTML = '';
        
        metaAPIData.adsLibrary.forEach((ad, index) => {
            const adCard = document.createElement('div');
            adCard.className = 'ad-library-card';
            adCard.innerHTML = `
                <div class="ad-header">
                    <strong>${ad.page_name}</strong>
                    <span class="ad-id">ID: ${ad.id}</span>
                </div>
                <div class="ad-title">${ad.ad_creative_title}</div>
                <div class="ad-body">${ad.ad_creative_body.substring(0, 150)}...</div>
                <div class="ad-stats">
                    <div class="stat-item">
                        <span class="stat-label">ターゲット:</span>
                        <span class="stat-value">${ad.target_gender}, ${ad.target_ages}歳</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">リーチ:</span>
                        <span class="stat-value">${ad.eu_total_reach} (EU)</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">配信期間:</span>
                        <span class="stat-value">${ad.ad_delivery_start} - ${ad.ad_delivery_stop}</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-label">プラットフォーム:</span>
                        <span class="stat-value">${ad.platforms.join(', ')}</span>
                    </div>
                </div>
                <div class="ad-actions">
                    <button class="ad-action-btn" onclick="analyzeAd(${index})">📊 分析</button>
                    <button class="ad-action-btn" onclick="useAsTemplate(${index})">📋 テンプレート化</button>
                    <button class="ad-action-btn" onclick="window.open('${ad.snapshot_url}', '_blank')">🔗 詳細</button>
                </div>
            `;
            container.appendChild(adCard);
        });
    }, 1000);
}

// Analyze ad
function analyzeAd(index) {
    const ad = metaAPIData.adsLibrary[index];
    const messagesContainer = document.getElementById('variation-messages');
    
    const analysisMsg = document.createElement('div');
    analysisMsg.className = 'message bot';
    analysisMsg.innerHTML = `
        <span class="icon">📊</span>
        <p><strong>広告分析結果:</strong></p>
        <ul style="margin-left: 20px; margin-top: 10px;">
            <li>ターゲット: ${ad.target_gender}、${ad.target_ages}歳</li>
            <li>リーチ: ${ad.eu_total_reach}人 (EU地域)</li>
            <li>配信プラットフォーム: ${ad.platforms.length}個</li>
            <li>言語: ${ad.languages.join(', ')}</li>
        </ul>
        <p style="margin-top: 10px;">このクリエイティブは${ad.target_gender}向けに最適化されており、複数のプラットフォームで配信されています。</p>
    `;
    messagesContainer.appendChild(analysisMsg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Use ad as template
function useAsTemplate(index) {
    const ad = metaAPIData.adsLibrary[index];
    const messagesContainer = document.getElementById('variation-messages');
    
    const templateMsg = document.createElement('div');
    templateMsg.className = 'message bot';
    templateMsg.innerHTML = `
        <span class="icon">✅</span>
        <p>広告 "${ad.ad_creative_title}" をテンプレートとして保存しました。</p>
        <p style="margin-top: 10px;">このテンプレートを基に、以下の改善案を提案します:</p>
        <ul style="margin-left: 20px; margin-top: 10px;">
            <li>ターゲットオーディエンスの拡大</li>
            <li>リール形式への最適化 (9:16)</li>
            <li>Advantage+ オーディエンスの活用</li>
        </ul>
    `;
    messagesContainer.appendChild(templateMsg);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', function() {
    // Add Enter key support for main chat
    const mainChatInput = document.getElementById('main-chat-input');
    if (mainChatInput) {
        mainChatInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                sendMainMessage();
            }
        });
    }
    
    // Load recommendations if on journey screen
    const journeyScreen = document.getElementById('journey-screen');
    if (journeyScreen && journeyScreen.classList.contains('active')) {
        loadRecommendations();
    }
});


// ============================================
// FUNCTION 1: Media Operation Support AI × Optimization Score
// ============================================

let currentAccountId = "379122459531219"; // Default account

function startMediaOperationSupport() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    
    // Simulate user starting the conversation
    addMessage('user', '最適化スコアを確認したいです');
    
    setTimeout(() => {
        // AI responds with account selection
        addMessage('bot', 'かしこまりました。広告アカウントIDを選択してください。');
        
        setTimeout(() => {
            // Show account selector
            showAccountSelectorFunction1();
        }, 1000);
    }, 1000);
}

function respondToOptimizationRequest() {
    // Step 2: AI response (after user inputs)
    addMessage('bot', 'かしこまりました。広告アカウントIDを選択してください。');
    
    setTimeout(() => {
        // Step 3: Show account selector (manual - waits for user)
        showAccountSelectorFunction1();
    }, 1000);
}

function showAccountSelectorFunction1() {
    const accountSelectorHTML = `
        <div class="account-selector">
            <select id="accountSelect" class="account-dropdown">
                <option value="">アカウントを選択してください</option>
                <option value="379122459531219">379122459531219 - Main Account</option>
                <option value="123456789012345">123456789012345 - Test Account</option>
            </select>
            <button onclick="confirmAccountSelectionFunction1()" class="confirm-btn">確認</button>
        </div>
    `;
    addMessage('bot', accountSelectorHTML, true);
}

function confirmAccountSelectionFunction1() {
    const selectedAccount = document.getElementById('accountSelect').value;
    if (!selectedAccount) {
        alert('アカウントを選択してください');
        return;
    }
    
    // Step 4: User selection confirmation (button click triggers this)
    addMessage('user', `アカウント ${selectedAccount} を選択しました`);
    
    setTimeout(() => {
        respondToAccountSelection();
    }, 500);
}

function respondToAccountSelection() {
    // Step 5: Loading message (after user confirms account)
    addMessage('bot', 'データを取得中...');
    
    setTimeout(() => {
        // Step 6: Show optimization score (automatic)
        showOptimizationScoreFunction1();
    }, 2000);
}

function showOptimizationScoreFunction1() {
    showCurrentScoreOnly('379122459531219');
    
    setTimeout(() => {
        // Step 7: Recommendations intro (automatic)
        addMessage('bot', '📋 推奨事項を一つずつ確認していきます：');
        
        setTimeout(() => {
            // Step 8: Show simple recommendation card (automatic)
            showSimpleRecommendationCard();
        }, 1000);
    }, 1500);
}

function showSimpleRecommendationCard() {
    const content = `
        <div class="simple-recommendation-card">
            <div class="rec-header-simple">
                <span class="rec-title-simple">予算の最適化</span>
                <span class="rec-impact-simple">+15% ROI向上</span>
            </div>
            <div class="rec-reason-simple">
                高パフォーマンスの広告セットに予算を再配分することで、ROIを向上させることができます。
            </div>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(() => {
        // Step 9: Show action buttons (manual - waits for user)
        showRecommendationActions();
    }, 1000);
}

function showRecommendationActions() {
    const content = `
        <div class="recommendation-actions">
            <button class="expand-details-btn" onclick="showDetailedRecommendations()">詳細を表示 ▼</button>
            <div class="action-buttons">
                <button class="apply-btn" onclick="applyRecommendationQuick()">適用</button>
                <button class="reject-btn" onclick="rejectRecommendationQuick()">却下</button>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
}

function showDetailedRecommendations() {
    // Wait for user to input: "詳細を表示"
    // Then AI will show detailed breakdown
}

function respondToDetailedView() {
    // Step 11: Show detailed breakdown (after user requests details)
    const content = `
        <div class="detailed-recommendations">
            <h4>📊 詳細な推奨事項</h4>
            <div class="rec-item-detailed">
                <div class="rec-item-header">
                    <span class="rec-item-title">広告セット「Summer Campaign」の予算増額</span>
                    <span class="rec-item-impact">+22% ROI</span>
                </div>
                <div class="rec-item-details">
                    <p>現在: ¥500/日 → 推奨: ¥750/日</p>
                    <p>理由: このセットのCPAが他より30%低く、拡張の余地があります</p>
                </div>
            </div>
            
            <div class="rec-item-detailed">
                <div class="rec-item-header">
                    <span class="rec-item-title">ターゲティングの調整</span>
                    <span class="rec-item-impact">+18% リーチ</span>
                </div>
                <div class="rec-item-details">
                    <p>類似オーディエンスの拡張を推奨</p>
                    <p>理由: 現在のオーディエンスサイズが制限要因となっています</p>
                </div>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(() => {
        // Step 12: Show individual item actions (manual - waits for user)
        showIndividualItemActions();
    }, 1000);
}

function showIndividualItemActions() {
    const content = `
        <div class="individual-actions">
            <div class="item-action-group">
                <span class="item-label">広告セット予算増額:</span>
                <button class="preview-btn" onclick="previewBudgetIncrease()">プレビュー</button>
                <button class="apply-item-btn" onclick="applyBudgetIncrease()">適用</button>
            </div>
            <div class="item-action-group">
                <span class="item-label">ターゲティング調整:</span>
                <button class="preview-btn" onclick="previewTargetingAdjustment()">プレビュー</button>
                <button class="apply-item-btn" onclick="applyTargetingAdjustment()">適用</button>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
}

function applyRecommendationQuick() {
    // User clicks apply button
    addMessage('user', '適用');
    
    setTimeout(() => {
        respondToApplyRecommendation();
    }, 500);
}

function respondToApplyRecommendation() {
    // Step 13: Applied summary and predicted effects (after user applies)
    addMessage('bot', '✅ 推奨事項を適用しています...');
    
    setTimeout(() => {
        const content = `
            <div class="apply-summary">
                <h4>✅ 適用完了</h4>
                <p>推奨事項を適用しました。以下の効果が期待されます：</p>
                <ul>
                    <li>ROI: +15%向上</li>
                    <li>リーチ: +12%拡大</li>
                    <li>CPA: -8%削減</li>
                </ul>
                <p>変更は5-10分で反映されます。</p>
            </div>
        `;
        addMessage('bot', content, true);
        
        setTimeout(() => {
            addMessage('bot', '📊 適用された変更の詳細をダッシュボードで確認できます。他にサポートが必要なことはありますか？');
        }, 1500);
    }, 1500);
}

function rejectRecommendationQuick() {
    // User clicks reject button
    addMessage('user', '却下');
    
    setTimeout(() => {
        respondToRejectRecommendation();
    }, 500);
}

function respondToRejectRecommendation() {
    addMessage('bot', '了解しました。この推奨事項は却下されました。');
    
    setTimeout(() => {
        addMessage('bot', '他の推奨事項を確認しますか？それとも別のサポートが必要ですか？');
    }, 1000);
}

function previewBudgetIncrease() {
    addMessage('bot', '📋 予算増額のプレビューを表示しています...');
}

function applyBudgetIncrease() {
    addMessage('bot', '✅ 広告セット予算を¥500/日から¥750/日に増額しました。');
}

function previewTargetingAdjustment() {
    addMessage('bot', '📋 ターゲティング調整のプレビューを表示しています...');
}

function applyTargetingAdjustment() {
    addMessage('bot', '✅ ターゲティングを調整し、類似オーディエンスを拡張しました。');
}

function showOpportunityScore() {
    showCurrentScoreOnly('379122459531219');
}

function showCurrentScoreOnly(accountId) {
    const content = `
        <div class="meta-opportunity-score">
            <div class="score-header-section">
                <div class="score-circle-meta">
                    <svg width="120" height="120" viewBox="0 0 120 120">
                        <circle cx="60" cy="60" r="54" fill="none" stroke="#e0e0e0" stroke-width="8"/>
                        <circle cx="60" cy="60" r="54" fill="none" stroke="#0066cc" stroke-width="8" 
                                stroke-dasharray="339.3" stroke-dashoffset="${339.3 - (339.3 * 59 / 100)}" 
                                transform="rotate(-90 60 60)"/>
                    </svg>
                    <div class="score-text">
                        <span class="score-num">59</span>
                        <span class="score-label">ポイント</span>
                    </div>
                </div>
                <div class="score-description">
                    <h3>最適化スコア</h3>
                    <p>パフォーマンスの向上に役立つことが実証されている推奨事項を適用しましょう。</p>
                </div>
            </div>
            
            <div class="score-availability">
                <span class="available-points">利用可能 26ポイント</span>
                <span class="dismissed-points">却下済み</span>
            </div>
        </div>
    `;
    
    addMessage('bot', content, true);
    
    setTimeout(() => {
        showRecommendationsFromAPI(accountId, false);
    }, 1500);
}

// Removed - not needed for simple mock

function showRecommendationsFromAPI(accountId) {
    // Group recommendations by type
    const grouped = {};
    metaAPIData.recommendations.forEach(rec => {
        if (!grouped[rec.type]) {
            grouped[rec.type] = [];
        }
        grouped[rec.type].push(rec);
    });
    
    let content = '<div class="meta-recommendations-list">';
    
    // Show top 2 recommendation types
    Object.keys(grouped).slice(0, 2).forEach(type => {
        const recs = grouped[type];
        const totalPoints = recs.reduce((sum, r) => sum + parseInt(r.recommendation_content.opportunity_score_lift), 0);
        
        content += `
            <div class="meta-rec-group">
                <div class="rec-group-header">
                    <h4>${recommendationTypeLabels[type] || type}を利用することで、パフォーマンスが改善する可能性があります</h4>
                    <span class="rec-group-points">+${totalPoints}ポイント</span>
                    <button class="rec-menu-btn">⋯</button>
                </div>
                
                <div class="rec-group-description">
                    <p>${recs[0].recommendation_content.body}</p>
                </div>
                
                <div class="rec-adsets-list">
                    ${recs.slice(0, 3).map((rec, idx) => `
                        <div class="rec-adset-item">
                            <div class="adset-thumbnail">
                                <div class="thumbnail-placeholder"></div>
                            </div>
                            <div class="adset-info">
                                <div class="adset-label">広告セット ${rec.object_ids ? rec.object_ids.length : 1}</div>
                                <div class="adset-lift">
                                    <span class="lift-label">成果の見込み</span>
                                    <span class="lift-value">${rec.recommendation_content.lift_estimate}</span>
                                    <span class="lift-source">Metaのテスト結果に基づく</span>
                                </div>
                            </div>
                            <div class="adset-actions">
                                <button class="adset-preview-btn" onclick="previewRecommendation('${type}', ${idx})">プレビュー</button>
                                <button class="adset-apply-btn" onclick="applyRecommendation('${type}', ${idx})">適用</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    });
    
    content += '</div>';
    
    addMessage('bot', content, true);
}

function previewRecommendation(type, index) {
    const recs = metaAPIData.recommendations.filter(r => r.type === type);
    const rec = recs[index];
    
    addMessage('user', 'プレビューを表示');
    
    setTimeout(() => {
        addMessage('bot', `📋 ${recommendationTypeLabels[type]}\n\n影響を受ける広告セット: ${rec.object_ids ? rec.object_ids.length : 1}件\n予測される改善: ${rec.recommendation_content.lift_estimate}`);
    }, 500);
}

function applyRecommendation(type, index) {
    const recs = metaAPIData.recommendations.filter(r => r.type === type);
    const rec = recs[index];
    
    addMessage('user', '適用します');
    
    setTimeout(() => {
        addMessage('bot', `✅ 適用完了しました。\n\n予測される改善: ${rec.recommendation_content.lift_estimate}`);
    }, 800);
}

function applyAllAPIRecommendations(accountId) {
    addMessage('user', 'すべての推奨事項を一括適用します');
    
    setTimeout(() => {
        const content = `
            <p><strong>🎉 すべての推奨事項を適用完了！</strong></p>
            <div class="all-applied-result">
                <div class="score-projection">
                    <div class="proj-before">
                        <span class="proj-label">現在</span>
                        <span class="proj-score">59点</span>
                    </div>
                    <div class="proj-arrow">→</div>
                    <div class="proj-after">
                        <span class="proj-label">予測</span>
                        <span class="proj-score">78点</span>
                    </div>
                </div>
                
                <div class="applied-summary">
                    <h4>✓ 適用された推奨事項:</h4>
                    <ul>
                        ${metaAPIData.recommendations.slice(0, 5).map(rec => 
                            `<li>${recommendationTypeLabels[rec.type]}: ${rec.lift_estimate}</li>`
                        ).join('')}
                    </ul>
                </div>
                
                <div class="next-steps-box">
                    <h4>📅 次のステップ</h4>
                    <p>変更内容は履歴データベースに保存されました。</p>
                    <p>2週間後に再度スコアを測定し、効果を検証することをお勧めします。</p>
                    <button class="action-btn" onclick="scheduleNextAnalysis()">
                        📅 次回分析をスケジュール
                    </button>
                </div>
            </div>
        `;
        addMessage('bot', content, true);
    }, 1500);
}

function scheduleNextAnalysis() {
    addMessage('user', '次回分析をスケジュールします');
    
    setTimeout(() => {
        addMessage('bot', '📅 2週間後（2025年11月28日）に自動分析を実行するようスケジュールしました。\n\nその時点でのスコアと今回の変更の効果を比較分析します。');
    }, 1000);
}

// ============================================
// FUNCTION 2: Variation Proposal (Placeholder)
// ============================================

function startVariationProposal() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    
    // Simulate user starting the conversation
    addMessage('user', '広告のトレンド分析をしたいです');
    
    setTimeout(() => {
        // AI responds
        addMessage('bot', 'かしこまりました。Ad Creative Library APIを使用してトレンド分析を行います。');
        
        setTimeout(() => {
            // Simulate user providing keyword
            addMessage('user', 'キーワード「lipstick」で検索します');
            
            setTimeout(() => {
                // Start the search process
                respondToSearchKeyword();
            }, 1000);
        }, 1000);
    }, 1000);
}

function respondToTrendAnalysisRequest() {
    // Step 2: AI response (after user requests trend analysis)
    addMessage('bot', 'かしこまりました。Ad Creative Library APIを使用してトレンド分析を行います。');
}

function respondToSearchKeyword() {
    // Step 4: AI searching (after user inputs search keyword)
    addMessage('bot', 'Ad Library APIで「lipstick」に関連する広告を検索中...');
    
    setTimeout(() => {
        // Step 5: Search complete (automatic)
        addMessage('bot', '✅ 検索完了！「lipstick」に関連する広告を523件見つけました。');
        
        setTimeout(() => {
            // Step 6: Show search results
            showAdLibraryResults();
            
            setTimeout(() => {
                // Step 7: User sorts by date (simulate user action)
                addMessage('user', 'ソート機能で新しい順に並び替えます');
                
                setTimeout(() => {
                    // Step 8: AI confirms sorting
                    addMessage('bot', '📅 新しい順で並び替えました。最新の広告トレンドが確認できます。');
                    
                    setTimeout(() => {
                        // Step 9: User selects 2 items (simulate user action)
                        addMessage('user', '2つの広告を選択してトレンド分析を進めます');
                        
                        setTimeout(() => {
                            // Step 10: AI confirms selection and starts analysis
                            simulateAdSelection();
                        }, 1000);
                    }, 2000);
                }, 1000);
            }, 2000);
        }, 1000);
    }, 2000);
}

function showAdLibraryResults() {
    const adResults = `
        <div class="ad-library-results">
            <div class="search-header">
                <h4>「lipstick」検索結果 (523件)</h4>
                <div class="filter-options">
                    <select class="filter-select">
                        <option>すべて</option>
                        <option>動画広告</option>
                        <option>画像広告</option>
                        <option>カルーセル</option>
                    </select>
                    <select class="sort-select" onchange="sortSearchResults(this.value)">
                        <option value="newest">新しい順</option>
                        <option value="oldest">古い順</option>
                        <option value="engagement">エンゲージメント順</option>
                    </select>
                </div>
            </div>
            
            <div class="sort-info">
                <span class="sort-indicator">📅 新しい順で表示中</span>
                <div class="quick-sort-buttons">
                    <button class="quick-sort-btn" onclick="sortByDateNewestFirst()" title="新しい順">📅↓</button>
                    <button class="quick-sort-btn" onclick="sortByDateOldestFirst()" title="古い順">📅↑</button>
                </div>
            </div>
            
            <div class="ad-grid" id="ad-grid-container">
                ${generateAdCards('newest')}
            </div>
            
            <div class="selection-controls">
                <div class="selection-info">
                    <span id="selected-count">0 選択済み</span>
                </div>
                <button id="continue-btn" class="continue-btn" onclick="confirmAdSelection()" disabled>
                    広告を選択してください
                </button>
            </div>
        </div>
    `;
    
    showRightPanel('Ad Library 検索結果', adResults);
    
    // Initialize sorting - this will be handled by the main flow now
}

function showFilteringOptions() {
    const filteringContent = `
        <div class="filtering-options">
            <h4>🔍 検索結果のフィルタリング</h4>
            <p>523件の検索結果から、分析に最適な広告を絞り込みましょう。</p>
            
            <div class="filter-categories">
                <div class="filter-category">
                    <h5>📱 広告フォーマット</h5>
                    <div class="filter-checkboxes">
                        <label class="filter-checkbox">
                            <input type="checkbox" value="video" checked> 動画広告 (312件)
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="image" checked> 画像広告 (156件)
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="carousel" checked> カルーセル広告 (55件)
                        </label>
                    </div>
                </div>
                
                <div class="filter-category">
                    <h5>📊 エンゲージメント範囲</h5>
                    <div class="filter-checkboxes">
                        <label class="filter-checkbox">
                            <input type="checkbox" value="high" checked> 高エンゲージメント (10K+) - 89件
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="medium" checked> 中エンゲージメント (5K-10K) - 234件
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="low"> 低エンゲージメント (5K未満) - 200件
                        </label>
                    </div>
                </div>
                
                <div class="filter-category">
                    <h5>📅 配信期間</h5>
                    <div class="filter-checkboxes">
                        <label class="filter-checkbox">
                            <input type="checkbox" value="recent" checked> 最近1週間 (45件)
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="month" checked> 最近1ヶ月 (178件)
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="quarter"> 最近3ヶ月 (300件)
                        </label>
                    </div>
                </div>
                
                <div class="filter-category">
                    <h5>🎯 ターゲット地域</h5>
                    <div class="filter-checkboxes">
                        <label class="filter-checkbox">
                            <input type="checkbox" value="japan" checked> 日本 (423件)
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="asia"> アジア太平洋 (78件)
                        </label>
                        <label class="filter-checkbox">
                            <input type="checkbox" value="global"> グローバル (22件)
                        </label>
                    </div>
                </div>
            </div>
            
            <div class="filter-summary">
                <div class="current-filter-count">
                    <span class="filter-count-number" id="filtered-count">89</span>
                    <span class="filter-count-text">件の広告が選択されています</span>
                </div>
                <div class="filter-recommendation">
                    💡 推奨: 高品質な分析のため、20-50件程度に絞り込むことをお勧めします
                </div>
            </div>
            
            <div class="filter-actions">
                <button class="apply-filters-btn" onclick="applyFiltersAndShowResults()">
                    <span class="btn-icon">✅</span>
                    <span class="btn-text">フィルターを適用して結果を表示</span>
                </button>
                <button class="skip-filters-btn" onclick="skipFilteringShowAll()">
                    <span class="btn-icon">⏭️</span>
                    <span class="btn-text">フィルターをスキップ（全件表示）</span>
                </button>
                <button class="preset-filters-btn" onclick="applyRecommendedFilters()">
                    <span class="btn-icon">⭐</span>
                    <span class="btn-text">推奨フィルターを適用</span>
                </button>
            </div>
        </div>
    `;
    
    addMessage('bot', filteringContent, true);
    
    // Add event listeners for real-time filter count updates
    setTimeout(() => {
        updateFilterCount();
        addEventListenersToFilters();
    }, 100);
}

// Global variables for sorting
let currentSortOrder = 'newest';

function sortSearchResults(sortOrder) {
    currentSortOrder = sortOrder;
    
    // Update the ad grid with sorted results
    const adGridContainer = document.getElementById('ad-grid-container');
    const sortIndicator = document.querySelector('.sort-indicator');
    
    if (adGridContainer) {
        // Clear current selection
        selectedAds = [];
        updateSelectionCounter();
        
        // Generate new sorted cards
        if (sortOrder === 'engagement') {
            adGridContainer.innerHTML = generateAdCardsByEngagement();
            sortIndicator.textContent = '📊 エンゲージメント順で表示中';
        } else {
            adGridContainer.innerHTML = generateAdCards(sortOrder);
            sortIndicator.textContent = sortOrder === 'newest' ? '📅 新しい順で表示中' : '📅 古い順で表示中';
        }
        
        // Show sorting feedback message
        addMessage('bot', `🔄 検索結果を${getSortDisplayName(sortOrder)}で並び替えました。`);
    }
}

function generateAdCardsByEngagement() {
    const ads = [
        { 
            title: 'Long-lasting Lip Color', 
            brand: 'Makeup Pro', 
            engagement: '15.2K', 
            type: 'carousel',
            date: '2024-11-14',
            dateDisplay: '2024年11月14日'
        },
        { 
            title: 'Luxury Lipstick Collection', 
            brand: 'Beauty Brand A', 
            engagement: '12.5K', 
            type: 'video',
            date: '2024-11-15',
            dateDisplay: '2024年11月15日'
        },
        { 
            title: 'Bold Red Lipstick', 
            brand: 'Classic Cosmetics', 
            engagement: '11.3K', 
            type: 'image',
            date: '2024-11-13',
            dateDisplay: '2024年11月13日'
        },
        { 
            title: 'Glossy Lip Collection', 
            brand: 'Shine Beauty', 
            engagement: '9.8K', 
            type: 'video',
            date: '2024-11-16',
            dateDisplay: '2024年11月16日'
        },
        { 
            title: 'Matte Finish Lipstick', 
            brand: 'Cosmetics Co.', 
            engagement: '8.9K', 
            type: 'image',
            date: '2024-11-12',
            dateDisplay: '2024年11月12日'
        },
        { 
            title: 'Natural Lip Tint', 
            brand: 'Organic Beauty', 
            engagement: '6.7K', 
            type: 'video',
            date: '2024-11-10',
            dateDisplay: '2024年11月10日'
        }
    ];
    
    return ads.map((ad, index) => `
        <div class="detailed-ad-card" data-ad-index="${index}" onclick="selectAdCard(${index})">
            <div class="ad-thumbnail">
                <div class="ad-type-badge">${ad.type}</div>
                <div class="ad-placeholder">📱</div>
            </div>
            <div class="ad-info">
                <div class="ad-title">${ad.title}</div>
                <div class="ad-brand">${ad.brand}</div>
                <div class="ad-engagement highlight-engagement">${ad.engagement} エンゲージメント</div>
                <div class="ad-date">${ad.dateDisplay}</div>
            </div>
            <div class="selection-indicator">
                <div class="checkbox"></div>
            </div>
        </div>
    `).join('');
}

function getSortDisplayName(sortOrder) {
    switch(sortOrder) {
        case 'newest': return '新しい順';
        case 'oldest': return '古い順';
        case 'engagement': return 'エンゲージメント順';
        default: return '新しい順';
    }
}

// Specific function to sort by date (newest to oldest) as requested
function sortByDateNewestFirst() {
    sortSearchResults('newest');
}

// Function to sort by date (oldest to newest)
function sortByDateOldestFirst() {
    sortSearchResults('oldest');
}

// Function to get formatted date for display
function formatDateForDisplay(dateString) {
    const date = new Date(dateString);
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}年${month}月${day}日`;
}

function updateSelectionCounter() {
    const selectedCount = document.getElementById('selected-count');
    const continueBtn = document.getElementById('continue-btn');
    
    if (selectedCount) {
        selectedCount.textContent = `${selectedAds.length} 選択済み`;
    }
    
    if (continueBtn) {
        continueBtn.disabled = selectedAds.length === 0;
        if (selectedAds.length > 0) {
            continueBtn.textContent = '分析を開始';
            continueBtn.style.background = '#28a745';
        } else {
            continueBtn.textContent = '広告を選択してください';
            continueBtn.style.background = '#ccd0d5';
        }
    }
}

function generateAdCards(sortBy = 'newest') {
    const ads = [
        { 
            title: 'Luxury Lipstick Collection', 
            brand: 'Beauty Brand A', 
            engagement: '12.5K', 
            type: 'video',
            date: '2024-11-15',
            dateDisplay: '2024年11月15日'
        },
        { 
            title: 'Matte Finish Lipstick', 
            brand: 'Cosmetics Co.', 
            engagement: '8.9K', 
            type: 'image',
            date: '2024-11-12',
            dateDisplay: '2024年11月12日'
        },
        { 
            title: 'Long-lasting Lip Color', 
            brand: 'Makeup Pro', 
            engagement: '15.2K', 
            type: 'carousel',
            date: '2024-11-14',
            dateDisplay: '2024年11月14日'
        },
        { 
            title: 'Natural Lip Tint', 
            brand: 'Organic Beauty', 
            engagement: '6.7K', 
            type: 'video',
            date: '2024-11-10',
            dateDisplay: '2024年11月10日'
        },
        { 
            title: 'Bold Red Lipstick', 
            brand: 'Classic Cosmetics', 
            engagement: '11.3K', 
            type: 'image',
            date: '2024-11-13',
            dateDisplay: '2024年11月13日'
        },
        { 
            title: 'Glossy Lip Collection', 
            brand: 'Shine Beauty', 
            engagement: '9.8K', 
            type: 'video',
            date: '2024-11-16',
            dateDisplay: '2024年11月16日'
        }
    ];
    
    // Sort ads by date
    const sortedAds = sortAdsByDate(ads, sortBy);
    
    return sortedAds.map((ad, index) => `
        <div class="detailed-ad-card" data-ad-index="${index}" data-original-index="${ads.indexOf(ad)}" onclick="selectAdCard(${ads.indexOf(ad)})">
            <div class="ad-thumbnail">
                <div class="ad-type-badge">${ad.type}</div>
                <div class="ad-placeholder">📱</div>
            </div>
            <div class="ad-info">
                <div class="ad-title">${ad.title}</div>
                <div class="ad-brand">${ad.brand}</div>
                <div class="ad-engagement">${ad.engagement} エンゲージメント</div>
                <div class="ad-date">${ad.dateDisplay}</div>
            </div>
            <div class="selection-indicator">
                <div class="checkbox"></div>
            </div>
        </div>
    `).join('');
}

function sortAdsByDate(ads, sortOrder) {
    return [...ads].sort((a, b) => {
        const dateA = new Date(a.date);
        const dateB = new Date(b.date);
        
        if (sortOrder === 'newest') {
            return dateB - dateA; // Newest first
        } else {
            return dateA - dateB; // Oldest first
        }
    });
}

function simulateAdSelection() {
    // Simulate selecting 2 ads automatically for demo
    selectedAds = [0, 1]; // Select first 2 ads
    
    // Update UI to show selection
    setTimeout(() => {
        const adCards = document.querySelectorAll('.ad-card');
        if (adCards.length >= 2) {
            adCards[0].classList.add('selected');
            adCards[1].classList.add('selected');
            
            // Update selection counter
            const selectedCount = document.getElementById('selected-count');
            if (selectedCount) {
                selectedCount.textContent = '2 選択済み';
            }
            
            // Enable continue button
            const continueBtn = document.getElementById('continue-btn');
            if (continueBtn) {
                continueBtn.disabled = false;
                continueBtn.textContent = '選択した広告でトレンド分析を開始';
            }
        }
        
        // AI confirms the selection
        addMessage('bot', '✅ 2件の広告が選択されました。トレンド分析を開始します。');
        
        setTimeout(() => {
            respondToStartAnalysis();
        }, 1500);
    }, 1000);
}

function confirmAdSelection() {
    if (selectedAds.length === 0) return;
    
    // Step 7: User selects ads (button click triggers this)
    const selectedNumbers = selectedAds.map(i => i + 1).join('、');
    addMessage('user', `広告カード ${selectedNumbers} を選択しました`);
    
    setTimeout(() => {
        respondToAdSelection();
        
        setTimeout(() => {
            // Auto-proceed to analysis
            addMessage('user', 'トレンド分析を開始します');
            
            setTimeout(() => {
                respondToStartAnalysis();
            }, 500);
        }, 1000);
    }, 500);
}

function respondToAdSelection() {
    // Step 8: AI confirmation (after user selects ads)
    addMessage('bot', `✅ ${selectedAds.length}件の広告を選択いただきました。`);
}

function respondToStartAnalysis() {
    // Step 10: AI analyzing (after user starts analysis)
    addMessage('bot', '🤖 AIがトレンド分析を実行中...');
    addMessage('bot', '📊 分析完了後、あなたの広告との比較分析も実施予定です');
    
    setTimeout(() => {
        // Step 11: Analysis complete (automatic)
        addMessage('bot', '✅ トレンド分析完了！詳細なレポートを右側のパネルで確認できます。');
        
        setTimeout(() => {
            // Show trend report
            showTrendAnalysisReport();
            
            // 右パネルのボタンで比較を促す
            setTimeout(() => {
                addMessage('bot', '📊 トレンド分析が完了しました！右側のパネルで詳細をご確認いただき、「比較分析を開始」ボタンをクリックしてください。');
            }, 500);
        }, 1000);
    }, 3000);
}

function showTrendAnalysisReport() {
    const reportContent = `
        <div class="trend-analysis-report">
            <h4>📊 トレンド分析レポート</h4>
            
            <div class="trend-summary">
                <div class="trend-metric">
                    <span class="metric-label">平均エンゲージメント率</span>
                    <span class="metric-value">4.2%</span>
                </div>
                <div class="trend-metric">
                    <span class="metric-label">主要カラートレンド</span>
                    <span class="metric-value">レッド系 (68%)</span>
                </div>
                <div class="trend-metric">
                    <span class="metric-label">人気フォーマット</span>
                    <span class="metric-value">縦型動画 (45%)</span>
                </div>
            </div>
            
            <div class="trend-insights">
                <h5>🔍 主要インサイト</h5>
                <ul>
                    <li>ライフスタイル統合型の広告が高いエンゲージメントを獲得</li>
                    <li>ユーザー生成コンテンツスタイルが効果的</li>
                    <li>ビフォー・アフター形式の動画が人気</li>
                    <li>季節プロモーション要素の組み込みが増加傾向</li>
                </ul>
            </div>
            
            <div class="creative-recommendations">
                <h5>💡 クリエイティブ提案</h5>
                <div class="rec-list">
                    <div class="rec-item">1. ライフスタイル統合バリエーション</div>
                    <div class="rec-item">2. ユーザー証言オーバーレイ</div>
                    <div class="rec-item">3. 季節テーマ適応</div>
                    <div class="rec-item">4. モバイルファースト縦型フォーマット</div>
                    <div class="rec-item">5. インタラクティブ要素追加</div>
                </div>
            </div>
            
            <div class="platform-breakdown">
                <h5>📱 配信プラットフォーム分析</h5>
                <div class="platform-stats">
                    <div class="platform-item">
                        <span class="platform-name">Instagram</span>
                        <div class="platform-bar">
                            <div class="platform-fill" style="width: 85%"></div>
                            <span class="platform-percentage">85%</span>
                        </div>
                    </div>
                    <div class="platform-item">
                        <span class="platform-name">Facebook</span>
                        <div class="platform-bar">
                            <div class="platform-fill" style="width: 70%"></div>
                            <span class="platform-percentage">70%</span>
                        </div>
                    </div>
                    <div class="platform-item">
                        <span class="platform-name">Reels</span>
                        <div class="platform-bar">
                            <div class="platform-fill" style="width: 60%"></div>
                            <span class="platform-percentage">60%</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="key-findings">
                <h5>🎯 主要発見事項</h5>
                <div class="findings-grid">
                    <div class="finding-card">
                        <div class="finding-icon">📈</div>
                        <div class="finding-text">
                            <strong>エンゲージメント向上</strong>
                            <p>縦型動画は横型より2.3倍高いエンゲージメント</p>
                        </div>
                    </div>
                    <div class="finding-card">
                        <div class="finding-icon">🎨</div>
                        <div class="finding-text">
                            <strong>カラートレンド</strong>
                            <p>暖色系カラーパレットが68%を占める</p>
                        </div>
                    </div>
                    <div class="finding-card">
                        <div class="finding-icon">👥</div>
                        <div class="finding-text">
                            <strong>ターゲット層</strong>
                            <p>Women 25-44が最も反応の良いセグメント</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- ボタンセクションをレポート内の一番下に配置 -->
            <div class="next-step-section">
                <h5>📊 次のステップ</h5>
                <p>このトレンド分析結果をあなたの広告と比較して、具体的な改善ポイントを特定しましょう。</p>
                
                <div class="comparison-action-buttons">
                    <button class="start-comparison-btn" onclick="startComparisonFromReport()">
                        <span class="btn-icon">🔍</span>
                        <span class="btn-text">比較分析を開始</span>
                    </button>
                    <button class="direct-comparison-btn" onclick="testShowComparisonReport()" style="background: #28a745; margin-left: 10px;">
                        <span class="btn-icon">📊</span>
                        <span class="btn-text">比較レポートを直接表示</span>
                    </button>
                    <button class="skip-comparison-btn" onclick="skipToImprovements()">
                        <span class="btn-icon">⏭️</span>
                        <span class="btn-text">改善提案へスキップ</span>
                    </button>
                </div>
                
                <div class="comparison-benefits">
                    <h6>比較分析で得られる情報：</h6>
                    <ul class="benefits-list">
                        <li>あなたの広告と業界トレンドのギャップ</li>
                        <li>優先すべき改善ポイントの特定</li>
                        <li>具体的な改善効果の予測</li>
                        <li>実装可能なアクションプラン</li>
                    </ul>
                </div>
            </div>
        </div>
    `;
    
    showRightPanel('トレンド分析レポート', reportContent);
}

function startComparisonFromReport() {
    // 右パネルのボタンから比較を開始
    addMessage('user', '比較分析を開始します');
    
    setTimeout(() => {
        addMessage('bot', '🔍 比較分析を開始します。まず、あなたのアカウントの広告データを取得します...');
        
        setTimeout(() => {
            respondToComparisonChoice();
        }, 1000);
    }, 500);
}

function skipToImprovements() {
    // 右パネルから改善提案へスキップ
    addMessage('user', '比較をスキップして改善提案へ進みます');
    
    setTimeout(() => {
        addMessage('bot', '⏭️ 比較をスキップして、トレンド分析結果に基づく改善提案を作成します。');
        
        setTimeout(() => {
            addMessage('bot', '🤖 AIが改善提案を生成中...');
            
            setTimeout(() => {
                showDetailedImprovements();
            }, 2000);
        }, 1000);
    }, 500);
}

function forceShowComparisonOptions() {
    // 確実に比較オプションを表示する関数
    console.log('Forcing comparison options display...');
    
    const content = `
        <div class="comparison-options comparison-highlight">
            <div class="comparison-prompt">
                <p>📊 トレンド分析が完了しました。次のステップを選択してください：</p>
            </div>
            <button class="comparison-btn primary" onclick="startComparison()">
                <span class="btn-icon">🔍</span>
                <span class="btn-text">はい、あなたの広告と比較します</span>
                <span class="btn-desc">業界トレンドとの詳細比較分析を実行</span>
            </button>
            <button class="comparison-btn secondary" onclick="skipComparison()">
                <span class="btn-icon">⏭️</span>
                <span class="btn-text">比較をスキップして改善提案へ</span>
                <span class="btn-desc">トレンド結果のみで改善案を作成</span>
            </button>
        </div>
    `;
    
    addMessage('bot', content, true);
    
    // さらに確実にするため、3秒後に再度表示を試行
    setTimeout(() => {
        if (!document.querySelector('.comparison-options')) {
            console.log('Comparison options not found, retrying...');
            addMessage('bot', content, true);
        }
    }, 3000);
    
    // 10秒後に自動的に比較を開始
    setTimeout(() => {
        addMessage('bot', '⏰ 自動的に比較分析を開始します...');
        setTimeout(() => {
            startComparison();
        }, 2000);
    }, 10000);
}

function showComparisonOptions() {
    const content = `
        <div class="comparison-options">
            <div class="comparison-prompt">
                <p>📊 トレンド分析が完了しました。次のステップを選択してください：</p>
            </div>
            <button class="comparison-btn primary" onclick="startComparison()">
                <span class="btn-icon">🔍</span>
                <span class="btn-text">はい、あなたの広告と比較します</span>
                <span class="btn-desc">業界トレンドとの詳細比較分析</span>
            </button>
            <button class="comparison-btn secondary" onclick="skipComparison()">
                <span class="btn-icon">⏭️</span>
                <span class="btn-text">比較をスキップして改善提案へ</span>
                <span class="btn-desc">トレンド結果のみで改善案を作成</span>
            </button>
        </div>
    `;
    addMessage('bot', content, true);
    
    // 強制的に比較に進む場合の自動継続（15秒後）
    setTimeout(() => {
        addMessage('bot', '⏰ 15秒経過しました。自動的に比較分析に進みます...');
        setTimeout(() => {
            startComparison();
        }, 2000);
    }, 15000);
}

function startComparison() {
    // Button click triggers comparison choice
    addMessage('user', 'はい、比較します');
    
    setTimeout(() => {
        addMessage('bot', '🔍 比較分析を開始します。まず、あなたのアカウントの広告データを取得します...');
        
        setTimeout(() => {
            respondToComparisonChoice();
        }, 1000);
    }, 500);
}

function respondToComparisonChoice() {
    // Step 14A: Loading user ads (after user chooses comparison)
    addMessage('bot', 'アカウント 379122459531219 の広告を読み込み中...');
    
    setTimeout(() => {
        // Step 15A: Show user ads selection (manual - waits for user)
        showUserAdsSelection();
    }, 2000);
}

function showUserAdsSelection() {
    const content = `
        <div class="user-ads-selection">
            <h4>比較対象の広告を選択してください</h4>
            <p class="selection-hint">トレンド分析結果と比較したい、あなたのアカウントの広告を選択してください</p>
            
            <div class="user-ad-list">
                <div class="user-ad-item detailed" onclick="selectUserAd('Campaign_Summer_2024')">
                    <div class="ad-thumbnail">
                        <div class="ad-preview">📱</div>
                        <div class="ad-type-badge">Video</div>
                    </div>
                    <div class="ad-details">
                        <span class="ad-name">Campaign_Summer_2024</span>
                        <span class="ad-description">夏季限定リップスティックキャンペーン</span>
                        <div class="ad-metrics">
                            <span class="metric">CTR: 1.2%</span>
                            <span class="metric">CPC: ¥45</span>
                            <span class="metric">CVR: 3.1%</span>
                        </div>
                    </div>
                    <div class="ad-status-container">
                        <span class="ad-status active">配信中</span>
                    </div>
                </div>
                
                <div class="user-ad-item detailed" onclick="selectUserAd('Autumn_Collection')">
                    <div class="ad-thumbnail">
                        <div class="ad-preview">🖼️</div>
                        <div class="ad-type-badge">Image</div>
                    </div>
                    <div class="ad-details">
                        <span class="ad-name">Autumn_Collection</span>
                        <span class="ad-description">秋の新色コレクション訴求</span>
                        <div class="ad-metrics">
                            <span class="metric">CTR: 0.8%</span>
                            <span class="metric">CPC: ¥52</span>
                            <span class="metric">CVR: 2.4%</span>
                        </div>
                    </div>
                    <div class="ad-status-container">
                        <span class="ad-status paused">一時停止</span>
                    </div>
                </div>
                
                <div class="user-ad-item detailed" onclick="selectUserAd('Holiday_Special')">
                    <div class="ad-thumbnail">
                        <div class="ad-preview">🎬</div>
                        <div class="ad-type-badge">Carousel</div>
                    </div>
                    <div class="ad-details">
                        <span class="ad-name">Holiday_Special</span>
                        <span class="ad-description">ホリデーギフトセット特集</span>
                        <div class="ad-metrics">
                            <span class="metric">予測CTR: 1.5%</span>
                            <span class="metric">予測CPC: ¥38</span>
                            <span class="metric">予測CVR: 4.2%</span>
                        </div>
                    </div>
                    <div class="ad-status-container">
                        <span class="ad-status draft">下書き</span>
                    </div>
                </div>
            </div>
            
            <div class="selection-summary">
                <div class="selected-info">
                    <span id="selected-ad-name">広告を選択してください</span>
                </div>
                <button class="select-compare-btn" onclick="confirmUserAdSelection()" disabled>
                    選択して比較開始
            </button>
        </div>
    `;
    addMessage('bot', content, true);
}

let selectedUserAd = null;

function selectUserAd(adName) {
    selectedUserAd = adName;
    
    // Update UI
    const adItems = document.querySelectorAll('.user-ad-item');
    adItems.forEach(item => item.classList.remove('selected'));
    event.target.closest('.user-ad-item').classList.add('selected');
    
    // Update selection info
    const selectedInfo = document.getElementById('selected-ad-name');
    if (selectedInfo) {
        selectedInfo.textContent = `選択中: ${adName}`;
    }
    
    // Enable comparison button
    const btn = document.querySelector('.select-compare-btn');
    if (btn) {
        btn.disabled = false;
        btn.textContent = '選択して比較開始';
        btn.style.background = '#1877f2';
        btn.style.color = 'white';
    }
    
    // Show preview of what will be compared
    setTimeout(() => {
        showComparisonPreview(adName);
    }, 500);
}

function showComparisonPreview(adName) {
    const previewContent = `
        <div class="comparison-preview">
            <h5>📊 比較プレビュー</h5>
            <div class="preview-items">
                <div class="preview-item">
                    <span class="preview-label">トレンド平均</span>
                    <div class="preview-metrics">
                        <span>CTR: 2.1%</span>
                        <span>エンゲージメント: 4.2%</span>
                    </div>
                </div>
                <div class="preview-vs">VS</div>
                <div class="preview-item">
                    <span class="preview-label">${adName}</span>
                    <div class="preview-metrics">
                        <span>CTR: ${getAdMetric(adName, 'ctr')}</span>
                        <span>エンゲージメント: ${getAdMetric(adName, 'engagement')}</span>
                    </div>
                </div>
            </div>
            <p class="preview-note">詳細な比較分析を実行して、改善ポイントを特定します</p>
        </div>
    `;
    
    addMessage('bot', previewContent, true);
}

function getAdMetric(adName, metric) {
    const adMetrics = {
        'Campaign_Summer_2024': { ctr: '1.2%', engagement: '2.8%' },
        'Autumn_Collection': { ctr: '0.8%', engagement: '2.1%' },
        'Holiday_Special': { ctr: '1.5%', engagement: '3.5%' }
    };
    
    return adMetrics[adName] ? adMetrics[adName][metric] : 'N/A';
}

function confirmUserAdSelection() {
    if (!selectedUserAd) return;
    
    console.log('confirmUserAdSelection called with:', selectedUserAd);
    
    // Button click triggers user ad selection
    addMessage('user', `${selectedUserAd} を比較します`);
    
    setTimeout(() => {
        console.log('About to call respondToUserAdSelection');
        respondToUserAdSelection();
    }, 500);
}

function respondToUserAdSelection() {
    // Step 17A: AI analyzing comparison (after user selects campaign)
    addMessage('bot', '🤖 AIが比較分析中...');
    addMessage('bot', '📊 データを収集しています...');
    
    setTimeout(() => {
        addMessage('bot', '⚡ 分析処理を実行中...');
        
        setTimeout(() => {
            // Step 18A: Show comparison report (automatic)
            addMessage('bot', '✅ 比較分析が完了しました！詳細レポートを表示します。');
            showComparisonReport();
        }, 1500);
    }, 2000);
}

function showComparisonReport() {
    console.log('showComparisonReport called with selectedUserAd:', selectedUserAd);
    
    const userMetrics = getUserAdMetrics(selectedUserAd);
    const trendMetrics = getTrendMetrics();
    
    const reportContent = `
        <div class="comparison-report">
            <h4>📊 包括的比較分析レポート</h4>
            <p class="report-subtitle">${selectedUserAd} vs 業界トレンド分析</p>
            
            <!-- 直近の広告確認セクション -->
            <div class="recent-ads-analysis">
                <h5>📋 直近の広告を確認する</h5>
                
                <div class="ads-comparison-grid">
                    <div class="ad-analysis-card">
                        <div class="ad-header">
                            <span class="ad-title">広告A</span>
                            <span class="ad-format-badge video">動画</span>
                        </div>
                        <div class="ad-details">
                            <div class="ad-strategy">💰 割引30%</div>
                            <div class="ad-campaign">⏰ 期間限定セール</div>
                        </div>
                        <div class="performance-prediction">
                            <h6>想定パフォーマンス</h6>
                            <div class="prediction-item">
                                <span class="metric-label">推定IMP</span>
                                <span class="metric-range">1,000～3,500</span>
                            </div>
                            <div class="prediction-item">
                                <span class="metric-label">ターゲット</span>
                                <span class="target-demo">20～30歳の女性</span>
                            </div>
                            <div class="prediction-item highlight">
                                <span class="metric-label">CVR</span>
                                <span class="metric-value">0.3%</span>
                            </div>
                        </div>
                    </div>
                    
                    <div class="ad-analysis-card">
                        <div class="ad-header">
                            <span class="ad-title">広告B</span>
                            <span class="ad-format-badge image">静止画</span>
                        </div>
                        <div class="ad-details">
                            <div class="ad-strategy">✨ 新商品発売</div>
                            <div class="ad-campaign">🎨 ブランドストーリー</div>
                        </div>
                        <div class="performance-prediction">
                            <h6>想定パフォーマンス</h6>
                            <div class="prediction-item">
                                <span class="metric-label">推定IMP</span>
                                <span class="metric-range">2,500～5,500</span>
                            </div>
                            <div class="prediction-item">
                                <span class="metric-label">ターゲット</span>
                                <span class="target-demo">18～25歳の女性</span>
                            </div>
                            <div class="prediction-item highlight">
                                <span class="metric-label">CTR</span>
                                <span class="metric-value">2.5%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 現在の広告アカウント状況と推奨事項 -->
            <div class="account-recommendations">
                <h5>💡 現在の広告アカウントの状況を踏まえて推奨事項</h5>
                
                <div class="recommendations-section">
                    <div class="recommendation-category">
                        <h6>📱 推奨フォーマット</h6>
                        <div class="format-recommendation">
                            <span class="format-combo">動画 + 静止画</span>
                            <p class="format-explanation">両フォーマットの組み合わせにより、幅広いオーディエンスにリーチし、異なる訴求ポイントを効果的に伝達</p>
                        </div>
                    </div>
                    
                    <div class="recommendation-category">
                        <h6>🎬 動画訴求</h6>
                        <div class="video-appeals">
                            <div class="appeal-option primary">
                                <span class="appeal-type">新発売</span>
                                <p class="appeal-description">商品の新しさと独自性を強調し、早期採用者の関心を引く</p>
                            </div>
                            <div class="appeal-option alternative">
                                <span class="appeal-type">販売実績</span>
                                <p class="appeal-description">例：1週間で累計300万本 - 社会的証明により信頼性を向上</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="recommendation-category">
                        <h6>🖼️ 静止画の訴求</h6>
                        <div class="image-appeal">
                            <div class="appeal-focus">
                                <span class="appeal-type">価格訴求</span>
                                <p class="appeal-description">明確な価格メリットを視覚的に表現し、購買意欲を直接的に刺激</p>
                            </div>
                            <div class="price-strategy-examples">
                                <div class="strategy-example">「30%OFF」</div>
                                <div class="strategy-example">「限定価格 ¥2,980」</div>
                                <div class="strategy-example">「今だけ特価」</div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="implementation-priority">
                    <h6>🎯 実装優先度</h6>
                    <div class="priority-list">
                        <div class="priority-item high">
                            <span class="priority-badge high">高</span>
                            <span class="priority-action">動画 + 静止画の組み合わせ配信開始</span>
                        </div>
                        <div class="priority-item medium">
                            <span class="priority-badge medium">中</span>
                            <span class="priority-action">価格訴求メッセージの A/B テスト実施</span>
                        </div>
                        <div class="priority-item low">
                            <span class="priority-badge low">低</span>
                            <span class="priority-action">販売実績データの収集と活用準備</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- パフォーマンス比較概要 -->
            <div class="comparison-overview">
                <div class="overview-card your-ad">
                    <h5>🎨 あなたの広告</h5>
                    <div class="ad-name">${selectedUserAd}</div>
                    <div class="overall-score">
                        <span class="score-label">総合パフォーマンススコア</span>
                        <span class="score-value ${userMetrics.overallScore >= 70 ? 'good' : userMetrics.overallScore >= 50 ? 'average' : 'poor'}">${userMetrics.overallScore}/100</span>
                    </div>
                    <div class="score-breakdown">
                        <div class="score-item">
                            <span>エンゲージメント</span>
                            <span>${userMetrics.engagement}%</span>
                        </div>
                        <div class="score-item">
                            <span>クリック効率</span>
                            <span>${userMetrics.ctr}%</span>
                        </div>
                        <div class="score-item">
                            <span>コンバージョン</span>
                            <span>${userMetrics.cvr}%</span>
                        </div>
                    </div>
                </div>
                
                <div class="overview-card trend-avg">
                    <h5>📊 業界ベンチマーク</h5>
                    <div class="ad-name">トップパフォーマー平均</div>
                    <div class="overall-score">
                        <span class="score-label">業界平均スコア</span>
                        <span class="score-value good">${trendMetrics.overallScore}/100</span>
                    </div>
                    <div class="score-breakdown">
                        <div class="score-item">
                            <span>エンゲージメント</span>
                            <span>${trendMetrics.engagement}%</span>
                        </div>
                        <div class="score-item">
                            <span>クリック効率</span>
                            <span>${trendMetrics.ctr}%</span>
                        </div>
                        <div class="score-item">
                            <span>コンバージョン</span>
                            <span>${trendMetrics.cvr}%</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 詳細パフォーマンス分析 -->
            <div class="performance-analysis">
                <h5>📈 詳細パフォーマンス分析</h5>
                
                <!-- エンゲージメント分析 -->
                <div class="analysis-section">
                    <h6>💬 エンゲージメント分析</h6>
                    <div class="metric-comparison-detailed">
                        <div class="metric-header">
                            <span class="metric-name">エンゲージメント率</span>
                            <span class="metric-gap ${userMetrics.engagement >= trendMetrics.engagement ? 'positive' : 'negative'}">
                                ${userMetrics.engagement >= trendMetrics.engagement ? '+' : ''}${(userMetrics.engagement - trendMetrics.engagement).toFixed(1)}%
                            </span>
                        </div>
                        <div class="metric-bars">
                            <div class="metric-bar">
                                <span class="bar-label">あなたの広告</span>
                                <div class="bar-container">
                                    <div class="bar-fill your-bar" style="width: ${Math.min((userMetrics.engagement / Math.max(trendMetrics.engagement, userMetrics.engagement)) * 100, 100)}%"></div>
                                    <span class="bar-value">${userMetrics.engagement}%</span>
                                </div>
                            </div>
                            <div class="metric-bar">
                                <span class="bar-label">業界トレンド</span>
                                <div class="bar-container">
                                    <div class="bar-fill trend-bar" style="width: ${Math.min((trendMetrics.engagement / Math.max(trendMetrics.engagement, userMetrics.engagement)) * 100, 100)}%"></div>
                                    <span class="bar-value">${trendMetrics.engagement}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="metric-insights">
                            <p>${generateEngagementInsight(userMetrics.engagement, trendMetrics.engagement)}</p>
                        </div>
                    </div>
                </div>

                <!-- クリック率分析 -->
                <div class="analysis-section">
                    <h6>🖱️ クリック率分析</h6>
                    <div class="metric-comparison-detailed">
                        <div class="metric-header">
                            <span class="metric-name">クリック率 (CTR)</span>
                            <span class="metric-gap ${userMetrics.ctr >= trendMetrics.ctr ? 'positive' : 'negative'}">
                                ${userMetrics.ctr >= trendMetrics.ctr ? '+' : ''}${(userMetrics.ctr - trendMetrics.ctr).toFixed(1)}%
                            </span>
                        </div>
                        <div class="metric-bars">
                            <div class="metric-bar">
                                <span class="bar-label">あなたの広告</span>
                                <div class="bar-container">
                                    <div class="bar-fill your-bar" style="width: ${Math.min((userMetrics.ctr / Math.max(trendMetrics.ctr, userMetrics.ctr)) * 100, 100)}%"></div>
                                    <span class="bar-value">${userMetrics.ctr}%</span>
                                </div>
                            </div>
                            <div class="metric-bar">
                                <span class="bar-label">業界トレンド</span>
                                <div class="bar-container">
                                    <div class="bar-fill trend-bar" style="width: ${Math.min((trendMetrics.ctr / Math.max(trendMetrics.ctr, userMetrics.ctr)) * 100, 100)}%"></div>
                                    <span class="bar-value">${trendMetrics.ctr}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="metric-insights">
                            <p>${generateCTRInsight(userMetrics.ctr, trendMetrics.ctr)}</p>
                        </div>
                    </div>
                </div>

                <!-- コンバージョン分析 -->
                <div class="analysis-section">
                    <h6>🎯 コンバージョン分析</h6>
                    <div class="metric-comparison-detailed">
                        <div class="metric-header">
                            <span class="metric-name">コンバージョン率 (CVR)</span>
                            <span class="metric-gap ${userMetrics.cvr >= trendMetrics.cvr ? 'positive' : 'negative'}">
                                ${userMetrics.cvr >= trendMetrics.cvr ? '+' : ''}${(userMetrics.cvr - trendMetrics.cvr).toFixed(1)}%
                            </span>
                        </div>
                        <div class="metric-bars">
                            <div class="metric-bar">
                                <span class="bar-label">あなたの広告</span>
                                <div class="bar-container">
                                    <div class="bar-fill your-bar" style="width: ${Math.min((userMetrics.cvr / Math.max(trendMetrics.cvr, userMetrics.cvr)) * 100, 100)}%"></div>
                                    <span class="bar-value">${userMetrics.cvr}%</span>
                                </div>
                            </div>
                            <div class="metric-bar">
                                <span class="bar-label">業界トレンド</span>
                                <div class="bar-container">
                                    <div class="bar-fill trend-bar" style="width: ${Math.min((trendMetrics.cvr / Math.max(trendMetrics.cvr, userMetrics.cvr)) * 100, 100)}%"></div>
                                    <span class="bar-value">${trendMetrics.cvr}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="metric-insights">
                            <p>${generateCVRInsight(userMetrics.cvr, trendMetrics.cvr)}</p>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="detailed-comparison">
                <h5>📈 詳細メトリクス比較</h5>
                
                <div class="metric-comparison">
                    <div class="metric-row">
                        <span class="metric-name">エンゲージメント率</span>
                        <div class="metric-bars">
                            <div class="metric-bar">
                                <span class="bar-label">あなた</span>
                                <div class="bar-container">
                                    <div class="bar-fill your-bar" style="width: ${(userMetrics.engagement / trendMetrics.engagement) * 100}%"></div>
                                    <span class="bar-value">${userMetrics.engagement}%</span>
                                </div>
                            </div>
                            <div class="metric-bar">
                                <span class="bar-label">トレンド</span>
                                <div class="bar-container">
                                    <div class="bar-fill trend-bar" style="width: 100%"></div>
                                    <span class="bar-value">${trendMetrics.engagement}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="metric-gap ${userMetrics.engagement < trendMetrics.engagement ? 'negative' : 'positive'}">
                            ${userMetrics.engagement < trendMetrics.engagement ? '-' : '+'}${Math.abs(trendMetrics.engagement - userMetrics.engagement).toFixed(1)}%
                        </div>
                    </div>
                    
                    <div class="metric-row">
                        <span class="metric-name">クリック率</span>
                        <div class="metric-bars">
                            <div class="metric-bar">
                                <span class="bar-label">あなた</span>
                                <div class="bar-container">
                                    <div class="bar-fill your-bar" style="width: ${(userMetrics.ctr / trendMetrics.ctr) * 100}%"></div>
                                    <span class="bar-value">${userMetrics.ctr}%</span>
                                </div>
                            </div>
                            <div class="metric-bar">
                                <span class="bar-label">トレンド</span>
                                <div class="bar-container">
                                    <div class="bar-fill trend-bar" style="width: 100%"></div>
                                    <span class="bar-value">${trendMetrics.ctr}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="metric-gap ${userMetrics.ctr < trendMetrics.ctr ? 'negative' : 'positive'}">
                            ${userMetrics.ctr < trendMetrics.ctr ? '-' : '+'}${Math.abs(trendMetrics.ctr - userMetrics.ctr).toFixed(1)}%
                        </div>
                    </div>
                    
                    <div class="metric-row">
                        <span class="metric-name">コンバージョン率</span>
                        <div class="metric-bars">
                            <div class="metric-bar">
                                <span class="bar-label">あなた</span>
                                <div class="bar-container">
                                    <div class="bar-fill your-bar" style="width: ${(userMetrics.cvr / trendMetrics.cvr) * 100}%"></div>
                                    <span class="bar-value">${userMetrics.cvr}%</span>
                                </div>
                            </div>
                            <div class="metric-bar">
                                <span class="bar-label">トレンド</span>
                                <div class="bar-container">
                                    <div class="bar-fill trend-bar" style="width: 100%"></div>
                                    <span class="bar-value">${trendMetrics.cvr}%</span>
                                </div>
                            </div>
                        </div>
                        <div class="metric-gap ${userMetrics.cvr < trendMetrics.cvr ? 'negative' : 'positive'}">
                            ${userMetrics.cvr < trendMetrics.cvr ? '-' : '+'}${Math.abs(trendMetrics.cvr - userMetrics.cvr).toFixed(1)}%
                        </div>
                    </div>
                </div>
            </div>
            
            <!-- クリエイティブ要素分析 -->
            <div class="creative-analysis">
                <h5>🎨 クリエイティブ要素分析</h5>
                <div class="creative-breakdown">
                    <div class="creative-category">
                        <h6>📱 フォーマット分析</h6>
                        <div class="format-comparison">
                            <div class="format-item">
                                <span class="format-label">あなたの広告</span>
                                <span class="format-type">縦型動画 (9:16)</span>
                                <span class="format-performance good">✅ トレンド適合</span>
                            </div>
                            <div class="format-recommendation">
                                <p>📊 業界データ: 縦型動画は横型より平均2.3倍高いエンゲージメントを獲得</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="creative-category">
                        <h6>🎨 ビジュアル要素</h6>
                        <div class="visual-analysis">
                            <div class="visual-item">
                                <span class="visual-aspect">カラーパレット</span>
                                <span class="visual-score ${userMetrics.colorTrend >= 70 ? 'good' : 'average'}">
                                    ${userMetrics.colorTrend}% トレンド適合
                                </span>
                            </div>
                            <div class="visual-item">
                                <span class="visual-aspect">テキスト配置</span>
                                <span class="visual-score ${userMetrics.textPlacement >= 70 ? 'good' : 'average'}">
                                    ${userMetrics.textPlacement}% 最適化済み
                                </span>
                            </div>
                            <div class="visual-item">
                                <span class="visual-aspect">ブランド露出</span>
                                <span class="visual-score ${userMetrics.brandExposure >= 70 ? 'good' : 'average'}">
                                    ${userMetrics.brandExposure}% 効果的
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- オーディエンス分析 -->
            <div class="audience-analysis">
                <h5>👥 オーディエンス反応分析</h5>
                <div class="audience-breakdown">
                    <div class="audience-segment">
                        <h6>年齢層別パフォーマンス</h6>
                        <div class="age-performance">
                            <div class="age-group">
                                <span class="age-label">18-24歳</span>
                                <div class="performance-bar">
                                    <div class="bar-fill" style="width: ${userMetrics.age18_24}%"></div>
                                    <span class="bar-value">${userMetrics.age18_24}%</span>
                                </div>
                                <span class="trend-comparison ${userMetrics.age18_24 >= 65 ? 'above' : 'below'}">
                                    業界平均 ${userMetrics.age18_24 >= 65 ? '上回る' : '下回る'}
                                </span>
                            </div>
                            <div class="age-group">
                                <span class="age-label">25-34歳</span>
                                <div class="performance-bar">
                                    <div class="bar-fill" style="width: ${userMetrics.age25_34}%"></div>
                                    <span class="bar-value">${userMetrics.age25_34}%</span>
                                </div>
                                <span class="trend-comparison ${userMetrics.age25_34 >= 70 ? 'above' : 'below'}">
                                    業界平均 ${userMetrics.age25_34 >= 70 ? '上回る' : '下回る'}
                                </span>
                            </div>
                            <div class="age-group">
                                <span class="age-label">35-44歳</span>
                                <div class="performance-bar">
                                    <div class="bar-fill" style="width: ${userMetrics.age35_44}%"></div>
                                    <span class="bar-value">${userMetrics.age35_44}%</span>
                                </div>
                                <span class="trend-comparison ${userMetrics.age35_44 >= 60 ? 'above' : 'below'}">
                                    業界平均 ${userMetrics.age35_44 >= 60 ? '上回る' : '下回る'}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 競合比較分析 -->
            <div class="competitive-analysis">
                <h5>🏆 競合比較分析</h5>
                <div class="competitor-comparison">
                    <div class="competitor-metrics">
                        <h6>主要競合との比較</h6>
                        <div class="competitor-table">
                            <div class="table-header">
                                <span>メトリクス</span>
                                <span>あなた</span>
                                <span>競合A</span>
                                <span>競合B</span>
                                <span>業界平均</span>
                            </div>
                            <div class="table-row">
                                <span>エンゲージメント率</span>
                                <span class="${userMetrics.engagement >= 3.0 ? 'good' : 'average'}">${userMetrics.engagement}%</span>
                                <span>3.8%</span>
                                <span>3.2%</span>
                                <span>${trendMetrics.engagement}%</span>
                            </div>
                            <div class="table-row">
                                <span>クリック率</span>
                                <span class="${userMetrics.ctr >= 1.8 ? 'good' : 'average'}">${userMetrics.ctr}%</span>
                                <span>2.4%</span>
                                <span>1.9%</span>
                                <span>${trendMetrics.ctr}%</span>
                            </div>
                            <div class="table-row">
                                <span>コンバージョン率</span>
                                <span class="${userMetrics.cvr >= 3.5 ? 'good' : 'average'}">${userMetrics.cvr}%</span>
                                <span>4.1%</span>
                                <span>3.7%</span>
                                <span>${trendMetrics.cvr}%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 主要インサイト -->
            <div class="key-insights-expanded">
                <h5>🔍 主要インサイト & 発見事項</h5>
                <div class="insights-grid">
                    <div class="insight-card ${userMetrics.engagement >= trendMetrics.engagement ? 'positive' : 'negative'}">
                        <div class="insight-icon">💬</div>
                        <div class="insight-content">
                            <h6>エンゲージメント分析</h6>
                            <p>${generateEngagementInsight(userMetrics.engagement, trendMetrics.engagement)}</p>
                            <div class="insight-action">
                                ${userMetrics.engagement < trendMetrics.engagement ? 
                                    '推奨: インタラクティブ要素の追加を検討' : 
                                    '強み: 現在の戦略を継続・拡大'}
                            </div>
                        </div>
                    </div>
                    
                    <div class="insight-card ${userMetrics.ctr >= trendMetrics.ctr ? 'positive' : 'negative'}">
                        <div class="insight-icon">🖱️</div>
                        <div class="insight-content">
                            <h6>クリック効率分析</h6>
                            <p>${generateCTRInsight(userMetrics.ctr, trendMetrics.ctr)}</p>
                            <div class="insight-action">
                                ${userMetrics.ctr < trendMetrics.ctr ? 
                                    '推奨: CTA配置とメッセージの最適化' : 
                                    '強み: 効果的なCTA戦略を維持'}
                            </div>
                        </div>
                    </div>
                    
                    <div class="insight-card ${userMetrics.cvr >= trendMetrics.cvr ? 'positive' : 'negative'}">
                        <div class="insight-icon">🎯</div>
                        <div class="insight-content">
                            <h6>コンバージョン分析</h6>
                            <p>${generateCVRInsight(userMetrics.cvr, trendMetrics.cvr)}</p>
                            <div class="insight-action">
                                ${userMetrics.cvr < trendMetrics.cvr ? 
                                    '推奨: ランディングページの最適化' : 
                                    '強み: 高いコンバージョン戦略を活用'}
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- 改善機会の詳細分析 -->
            <div class="improvement-opportunities-detailed">
                <h5>🚀 優先改善機会 & ROI予測</h5>
                <div class="opportunities-list">
                    ${generateDetailedOpportunities(userMetrics, trendMetrics)}
                </div>
            </div>

            <!-- 実装ロードマップ -->
            <div class="implementation-roadmap">
                <h5>📅 実装ロードマップ</h5>
                <div class="roadmap-timeline">
                    <div class="timeline-item immediate">
                        <div class="timeline-marker">1週間</div>
                        <div class="timeline-content">
                            <h6>即座に実装可能</h6>
                            <ul>
                                <li>CTAボタンの色とテキスト最適化</li>
                                <li>広告コピーのA/Bテスト開始</li>
                                <li>ターゲティング精度向上</li>
                            </ul>
                        </div>
                    </div>
                    <div class="timeline-item short-term">
                        <div class="timeline-marker">2-4週間</div>
                        <div class="timeline-content">
                            <h6>短期改善項目</h6>
                            <ul>
                                <li>新しいクリエイティブバリエーション制作</li>
                                <li>ランディングページ最適化</li>
                                <li>オーディエンスセグメント拡張</li>
                            </ul>
                        </div>
                    </div>
                    <div class="timeline-item long-term">
                        <div class="timeline-marker">1-3ヶ月</div>
                        <div class="timeline-content">
                            <h6>長期戦略項目</h6>
                            <ul>
                                <li>ブランド認知度向上キャンペーン</li>
                                <li>クロスプラットフォーム戦略</li>
                                <li>顧客ライフサイクル最適化</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            <!-- アクションプラン -->
            <div class="action-plan">
                <h5>📋 推奨アクションプラン</h5>
                <div class="action-buttons-expanded">
                    <button class="action-btn primary large" onclick="generateDetailedPlan()">
                        <span class="btn-icon">📊</span>
                        <span class="btn-text">詳細改善プランを生成</span>
                        <span class="btn-subtitle">具体的な実装手順とKPI設定</span>
                    </button>
                    <button class="action-btn secondary" onclick="exportComparisonReport()">
                        <span class="btn-icon">📄</span>
                        <span class="btn-text">レポートをエクスポート</span>
                    </button>
                    <button class="action-btn tertiary" onclick="scheduleFollowUp()">
                        <span class="btn-icon">📅</span>
                        <span class="btn-text">フォローアップを設定</span>
                    </button>
                </div>
                
                <div class="expected-results">
                    <h6>📈 期待される改善効果</h6>
                    <div class="results-grid">
                        <div class="result-item">
                            <span class="result-metric">エンゲージメント率</span>
                            <span class="result-improvement">+${(trendMetrics.engagement - userMetrics.engagement + 0.5).toFixed(1)}%</span>
                            <span class="result-timeframe">4-6週間で達成可能</span>
                        </div>
                        <div class="result-item">
                            <span class="result-metric">クリック率</span>
                            <span class="result-improvement">+${(trendMetrics.ctr - userMetrics.ctr + 0.3).toFixed(1)}%</span>
                            <span class="result-timeframe">2-4週間で達成可能</span>
                        </div>
                        <div class="result-item">
                            <span class="result-metric">コンバージョン率</span>
                            <span class="result-improvement">+${(trendMetrics.cvr - userMetrics.cvr + 0.4).toFixed(1)}%</span>
                            <span class="result-timeframe">6-8週間で達成可能</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    console.log('About to show right panel with comparison report');
    showRightPanel('詳細比較分析レポート', reportContent);
    console.log('Right panel should now be showing comparison report');
    addMessage('bot', '📊 詳細な比較分析が完了しました！右側のパネルで包括的な分析結果をご確認ください。');
    
    setTimeout(() => {
        addMessage('bot', 'あなたの広告は業界トレンドと比較して、いくつかの改善機会が見つかりました。具体的なアクションプランを作成しますか？');
        
        setTimeout(() => {
            showComparisonNextSteps();
        }, 1000);
    }, 2000);
}

function getUserAdMetrics(adName) {
    const metrics = {
        'Campaign_Summer_2024': { 
            engagement: 2.8, 
            ctr: 1.2, 
            cvr: 3.1, 
            overallScore: 68,
            colorTrend: 75,
            textPlacement: 82,
            brandExposure: 65,
            age18_24: 68,
            age25_34: 74,
            age35_44: 58
        },
        'Autumn_Collection': { 
            engagement: 2.1, 
            ctr: 0.8, 
            cvr: 2.4, 
            overallScore: 58,
            colorTrend: 60,
            textPlacement: 70,
            brandExposure: 55,
            age18_24: 55,
            age25_34: 62,
            age35_44: 48
        },
        'Holiday_Special': { 
            engagement: 3.5, 
            ctr: 1.5, 
            cvr: 4.2, 
            overallScore: 78,
            colorTrend: 85,
            textPlacement: 88,
            brandExposure: 80,
            age18_24: 78,
            age25_34: 82,
            age35_44: 70
        }
    };
    
    return metrics[adName] || { engagement: 2.5, ctr: 1.0, cvr: 3.0, overallScore: 65 };
}

function getTrendMetrics() {
    return {
        engagement: 4.2,
        ctr: 2.1,
        cvr: 4.8,
        overallScore: 85
    };
}

// 新しいインサイト生成関数
function generateEngagementInsight(userEng, trendEng) {
    if (userEng >= trendEng) {
        return `あなたの広告のエンゲージメント率は業界平均を${(userEng - trendEng).toFixed(1)}%上回っており、優秀なパフォーマンスを示しています。この強みを活かして他のメトリクスも向上させましょう。`;
    } else {
        const gap = (trendEng - userEng).toFixed(1);
        return `エンゲージメント率が業界平均より${gap}%低い状況です。インタラクティブ要素の追加、ストーリーテリングの強化、またはビジュアルの改善により、${gap}%以上の向上が期待できます。`;
    }
}

function generateCTRInsight(userCTR, trendCTR) {
    if (userCTR >= trendCTR) {
        return `クリック率は業界平均を${(userCTR - trendCTR).toFixed(1)}%上回っており、効果的なCTA戦略が機能しています。この成功パターンを他のキャンペーンにも展開することを推奨します。`;
    } else {
        const gap = (trendCTR - userCTR).toFixed(1);
        return `クリック率が業界平均より${gap}%低い状況です。CTAボタンの配置・色・テキストの最適化、または広告コピーの改善により、${gap}%以上の向上が見込めます。`;
    }
}

function generateCVRInsight(userCVR, trendCVR) {
    if (userCVR >= trendCVR) {
        return `コンバージョン率は業界平均を${(userCVR - trendCVR).toFixed(1)}%上回っており、効果的な顧客獲得戦略が確立されています。この高いコンバージョン率を維持しながら、リーチ拡大を検討しましょう。`;
    } else {
        const gap = (trendCVR - userCVR).toFixed(1);
        return `コンバージョン率が業界平均より${gap}%低い状況です。ランディングページの最適化、フォーム簡素化、または信頼性要素の追加により、${gap}%以上の向上が期待できます。`;
    }
}

function generateDetailedOpportunities(userMetrics, trendMetrics) {
    const opportunities = [];
    
    // エンゲージメント改善機会
    if (userMetrics.engagement < trendMetrics.engagement) {
        opportunities.push(`
            <div class="opportunity-item high-impact">
                <div class="opportunity-header">
                    <span class="opportunity-title">🎯 エンゲージメント率向上</span>
                    <span class="opportunity-impact">高インパクト</span>
                    <span class="opportunity-effort">中程度の工数</span>
                </div>
                <div class="opportunity-details">
                    <p><strong>現状:</strong> ${userMetrics.engagement}% (業界平均: ${trendMetrics.engagement}%)</p>
                    <p><strong>改善案:</strong> インタラクティブ要素追加、ストーリーテリング強化</p>
                    <p><strong>期待効果:</strong> +${(trendMetrics.engagement - userMetrics.engagement + 0.5).toFixed(1)}% (約${Math.round((trendMetrics.engagement - userMetrics.engagement + 0.5) / userMetrics.engagement * 100)}%向上)</p>
                    <p><strong>ROI予測:</strong> 実装コスト ¥150,000 → 月間収益増加 ¥450,000</p>
                </div>
            </div>
        `);
    }
    
    // CTR改善機会
    if (userMetrics.ctr < trendMetrics.ctr) {
        opportunities.push(`
            <div class="opportunity-item medium-impact">
                <div class="opportunity-header">
                    <span class="opportunity-title">🖱️ クリック率最適化</span>
                    <span class="opportunity-impact">中インパクト</span>
                    <span class="opportunity-effort">低工数</span>
                </div>
                <div class="opportunity-details">
                    <p><strong>現状:</strong> ${userMetrics.ctr}% (業界平均: ${trendMetrics.ctr}%)</p>
                    <p><strong>改善案:</strong> CTAボタン最適化、広告コピー改善</p>
                    <p><strong>期待効果:</strong> +${(trendMetrics.ctr - userMetrics.ctr + 0.3).toFixed(1)}% (約${Math.round((trendMetrics.ctr - userMetrics.ctr + 0.3) / userMetrics.ctr * 100)}%向上)</p>
                    <p><strong>ROI予測:</strong> 実装コスト ¥80,000 → 月間収益増加 ¥280,000</p>
                </div>
            </div>
        `);
    }
    
    // CVR改善機会
    if (userMetrics.cvr < trendMetrics.cvr) {
        opportunities.push(`
            <div class="opportunity-item high-impact">
                <div class="opportunity-header">
                    <span class="opportunity-title">🎯 コンバージョン率向上</span>
                    <span class="opportunity-impact">高インパクト</span>
                    <span class="opportunity-effort">高工数</span>
                </div>
                <div class="opportunity-details">
                    <p><strong>現状:</strong> ${userMetrics.cvr}% (業界平均: ${trendMetrics.cvr}%)</p>
                    <p><strong>改善案:</strong> ランディングページ最適化、フォーム改善</p>
                    <p><strong>期待効果:</strong> +${(trendMetrics.cvr - userMetrics.cvr + 0.4).toFixed(1)}% (約${Math.round((trendMetrics.cvr - userMetrics.cvr + 0.4) / userMetrics.cvr * 100)}%向上)</p>
                    <p><strong>ROI予測:</strong> 実装コスト ¥300,000 → 月間収益増加 ¥720,000</p>
                </div>
            </div>
        `);
    }
    
    return opportunities.join('');
}

function generateInsights(userMetrics, trendMetrics) {
    const insights = [];
    
    if (userMetrics.engagement < trendMetrics.engagement) {
        insights.push(`<div class="insight-item negative">エンゲージメント率が業界平均より${(trendMetrics.engagement - userMetrics.engagement).toFixed(1)}%低い</div>`);
    }
    
    if (userMetrics.ctr < trendMetrics.ctr) {
        insights.push(`<div class="insight-item negative">クリック率が業界平均より${(trendMetrics.ctr - userMetrics.ctr).toFixed(1)}%低い</div>`);
    }
    
    if (userMetrics.cvr < trendMetrics.cvr) {
        insights.push(`<div class="insight-item negative">コンバージョン率が業界平均より${(trendMetrics.cvr - userMetrics.cvr).toFixed(1)}%低い</div>`);
    }
    
    insights.push(`<div class="insight-item neutral">総合的に${trendMetrics.overallScore - userMetrics.overallScore}点の改善余地があります</div>`);
    
    return insights.join('');
}

function generateOpportunities(userMetrics, trendMetrics) {
    const opportunities = [
        `<div class="opportunity-item high">縦型フォーマット採用でエンゲージメント率+35%向上の可能性</div>`,
        `<div class="opportunity-item medium">ライフスタイル要素追加でクリック率+28%向上の可能性</div>`,
        `<div class="opportunity-item medium">ユーザー証言追加でコンバージョン率+22%向上の可能性</div>`,
        `<div class="opportunity-item low">カラーパレット最適化で全体的なパフォーマンス向上</div>`
    ];
    
    return opportunities.join('');
}

// テスト用: 比較レポートを手動で表示する関数
function testShowComparisonReport() {
    selectedUserAd = 'Campaign_Summer_2024'; // テスト用に設定
    console.log('Testing comparison report with:', selectedUserAd);
    showComparisonReport();
}

function showComparisonNextSteps() {
    const content = `
        <div class="comparison-next-steps">
            <button class="next-step-btn" onclick="generateDetailedPlan()">📋 詳細改善プランを作成</button>
            <button class="next-step-btn" onclick="startABTestPlan()">🧪 A/Bテストプランを作成</button>
            <button class="next-step-btn" onclick="exportComparisonReport()">📄 比較レポートをエクスポート</button>
        </div>
    `;
    addMessage('bot', content, true);
    
    // Auto-continue after 8 seconds if no user action
    setTimeout(() => {
        autoGenerateDetailedPlan();
    }, 8000);
}

function generateDetailedPlan() {
    addMessage('user', '詳細改善プランを作成してください');
    
    setTimeout(() => {
        addMessage('bot', '🤖 AIが詳細な改善プランを作成中...');
        
        setTimeout(() => {
            addMessage('bot', '✅ 詳細改善プランが完成しました！優先度順に実装可能な改善案をご提案します。');
            // This would trigger the existing improvement generation flow
            showDetailedImprovements();
        }, 3000);
    }, 500);
}

function startABTestPlan() {
    addMessage('user', 'A/Bテストプランを作成してください');
    
    setTimeout(() => {
        addMessage('bot', '🧪 A/Bテストプランを作成中...');
        
        setTimeout(() => {
            addMessage('bot', '📊 A/Bテストプランが完成しました！統計的に有意な結果を得るためのテスト設計をご提案します。');
            showABTestPlan();
        }, 3000);
    }, 500);
}

function showABTestPlan() {
    const abTestContent = `
        <div class="ab-test-plan">
            <h4>🧪 A/Bテストプラン</h4>
            
            <div class="test-overview">
                <h5>テスト概要</h5>
                <p>現在の広告 vs トレンドベース改善版の比較テスト</p>
            </div>
            
            <div class="test-variants">
                <div class="variant">
                    <h6>バリアント A (コントロール)</h6>
                    <p>現在の ${selectedUserAd}</p>
                </div>
                <div class="variant">
                    <h6>バリアント B (改善版)</h6>
                    <p>トレンド分析に基づく最適化版</p>
                    <ul>
                        <li>縦型フォーマット (9:16)</li>
                        <li>ライフスタイル要素追加</li>
                        <li>ユーザー証言組み込み</li>
                    </ul>
                </div>
            </div>
            
            <div class="test-settings">
                <h5>推奨テスト設定</h5>
                <div class="setting-item">
                    <span class="setting-label">テスト期間:</span>
                    <span class="setting-value">14日間</span>
                </div>
                <div class="setting-item">
                    <span class="setting-label">トラフィック分割:</span>
                    <span class="setting-value">50% / 50%</span>
                </div>
                <div class="setting-item">
                    <span class="setting-label">最小サンプルサイズ:</span>
                    <span class="setting-value">1,000コンバージョン/バリアント</span>
                </div>
                <div class="setting-item">
                    <span class="setting-label">統計的有意性:</span>
                    <span class="setting-value">95%信頼区間</span>
                </div>
            </div>
        </div>
    `;
    
    showRightPanel('A/Bテストプラン', abTestContent);
}

function exportComparisonReport() {
    addMessage('user', '比較レポートをエクスポートします');
    
    setTimeout(() => {
        addMessage('bot', '📄 詳細比較分析レポートをエクスポートしました。\n\n含まれる内容：\n• メトリクス比較チャート\n• 主要インサイト\n• 改善機会の詳細\n• 推奨アクションプラン\n• A/Bテスト設計\n\nクライアント向けプレゼンテーション資料としてご活用ください。');
    }, 500);
}

function skipComparison() {
    // Button click triggers skip choice
    addMessage('user', 'スキップします');
    
    setTimeout(() => {
        // Step 14B: Analysis complete (after user skips comparison)
        addMessage('bot', '✅ トレンド分析が完了しました。');
        
        setTimeout(() => {
            // Continue conversation even after skipping
            addMessage('bot', 'トレンド分析の結果を基に、クリエイティブの改善提案を作成しますか？');
            
            setTimeout(() => {
                showImprovementOptions();
                
                // Auto-continue after 20 seconds if no user action (longer delay for comparison)
                setTimeout(() => {
                    autoGenerateImprovements();
                }, 20000);
            }, 1000);
        }, 1000);
    }, 500);
}

function showImprovementOptions() {
    const content = `
        <div class="improvement-options">
            <button class="improvement-btn" onclick="generateImprovements()">はい、改善提案を作成してください</button>
            <button class="improvement-btn secondary" onclick="exportTrendReport()">レポートをエクスポートします</button>
            <button class="improvement-btn secondary" onclick="endTrendAnalysis()">分析を終了します</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function generateImprovements() {
    // Button click triggers improvement generation
    addMessage('user', 'はい、改善提案を作成してください');
    
    setTimeout(() => {
        addMessage('bot', '🤖 AIが改善提案を生成中...');
        
        setTimeout(() => {
            showDetailedImprovements();
        }, 3000);
    }, 500);
}

function showDetailedImprovements() {
    addMessage('bot', '✅ 改善提案が完成しました！');
    
    const improvementContent = `
        <div class="detailed-improvements">
            <h4>🎯 具体的改善提案</h4>
            
            <div class="improvement-item">
                <h5>1. 縦型動画フォーマットへの変更</h5>
                <div class="improvement-details">
                    <p><strong>現状:</strong> 横型フォーマット (16:9)</p>
                    <p><strong>提案:</strong> 縦型フォーマット (9:16) に変更</p>
                    <p><strong>期待効果:</strong> エンゲージメント率 +35%向上</p>
                    <p><strong>実装方法:</strong> 既存動画を縦型にリサイズ、テキストとCTAを上下に配置</p>
                </div>
            </div>
            
            <div class="improvement-item">
                <h5>2. ライフスタイル要素の追加</h5>
                <div class="improvement-details">
                    <p><strong>現状:</strong> 商品単体の訴求</p>
                    <p><strong>提案:</strong> 日常生活シーンでの商品使用を描写</p>
                    <p><strong>期待効果:</strong> クリック率 +28%向上</p>
                    <p><strong>実装方法:</strong> モーニングルーティン、お出かけ前などのシーン追加</p>
                </div>
            </div>
            
            <div class="improvement-item">
                <h5>3. ユーザー証言の組み込み</h5>
                <div class="improvement-details">
                    <p><strong>現状:</strong> ブランドメッセージのみ</p>
                    <p><strong>提案:</strong> 実際のユーザーレビューやビフォーアフターを追加</p>
                    <p><strong>期待効果:</strong> コンバージョン率 +22%向上</p>
                    <p><strong>実装方法:</strong> テキストオーバーレイまたは音声での証言追加</p>
                </div>
            </div>
        </div>
    `;
    
    setTimeout(() => {
        showRightPanel('詳細改善提案', improvementContent);
        
        setTimeout(() => {
            addMessage('bot', 'これらの改善提案を実際のキャンペーンに適用しますか？それとも、さらに詳細な分析が必要でしょうか？');
            
            setTimeout(() => {
                showFinalOptions();
            }, 1000);
        }, 1000);
    }, 1000);
}

function showFinalOptions() {
    const content = `
        <div class="final-options">
            <button class="final-btn" onclick="applyImprovements()">改善提案を適用します</button>
            <button class="final-btn secondary" onclick="requestMoreAnalysis()">さらに詳細な分析をお願いします</button>
            <button class="final-btn secondary" onclick="exportAllReports()">すべてのレポートをエクスポート</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function applyImprovements() {
    addMessage('user', '改善提案を適用します');
    
    setTimeout(() => {
        addMessage('bot', '✅ 改善提案の適用を開始します。');
        
        setTimeout(() => {
            addMessage('bot', '📋 以下の改善を実装します：\n\n1. 既存クリエイティブを9:16フォーマットに変更\n2. ライフスタイルシーンを3パターン作成\n3. ユーザー証言を5件追加\n\n実装完了まで約2-3営業日かかります。進捗は随時ご報告いたします。');
            
            setTimeout(() => {
                addMessage('bot', '他にご質問やご要望はございますか？');
            }, 2000);
        }, 1500);
    }, 500);
}

function requestMoreAnalysis() {
    addMessage('user', 'さらに詳細な分析をお願いします');
    
    setTimeout(() => {
        addMessage('bot', '承知しました。どのような詳細分析をご希望でしょうか？');
        
        setTimeout(() => {
            const content = `
                <div class="analysis-options">
                    <button class="analysis-btn" onclick="competitorAnalysis()">競合他社分析</button>
                    <button class="analysis-btn" onclick="audienceAnalysis()">オーディエンス詳細分析</button>
                    <button class="analysis-btn" onclick="performancePrediction()">パフォーマンス予測</button>
                </div>
            `;
            addMessage('bot', content, true);
        }, 1000);
    }, 500);
}

function exportTrendReport() {
    addMessage('user', 'レポートをエクスポートします');
    
    setTimeout(() => {
        addMessage('bot', '📄 トレンド分析レポートをPDF形式でエクスポートしました。\n\n含まれる内容：\n• 検索結果サマリー\n• トレンド分析結果\n• 比較分析（実施した場合）\n• 改善提案\n\nダウンロードが開始されます。');
    }, 500);
}

function exportAllReports() {
    addMessage('user', 'すべてのレポートをエクスポート');
    
    setTimeout(() => {
        addMessage('bot', '📄 すべての分析レポートを統合PDFでエクスポートしました。\n\n• トレンド分析レポート\n• 比較分析レポート\n• 詳細改善提案\n• 実装ガイドライン\n\nクライアント向けプレゼンテーション資料としてご活用ください。');
    }, 500);
}

function endTrendAnalysis() {
    addMessage('user', '分析を終了します');
    
    setTimeout(() => {
        addMessage('bot', '✅ トレンド分析を終了いたします。\n\n本日の分析結果：\n• 523件の広告を分析\n• トレンドパターンを特定\n• 改善機会を3つ発見\n\nまたご利用いただき、ありがとうございました。他にご質問がございましたら、いつでもお声がけください。');
    }, 500);
}

function competitorAnalysis() {
    addMessage('user', '競合他社分析');
    
    setTimeout(() => {
        addMessage('bot', '🔍 競合他社の広告戦略を分析中...');
        
        setTimeout(() => {
            addMessage('bot', '📊 競合分析が完了しました。主要競合3社の戦略パターンと差別化ポイントを特定しました。詳細は右パネルでご確認ください。');
        }, 3000);
    }, 500);
}

function audienceAnalysis() {
    addMessage('user', 'オーディエンス詳細分析');
    
    setTimeout(() => {
        addMessage('bot', '👥 オーディエンスセグメント分析を実行中...');
        
        setTimeout(() => {
            addMessage('bot', '📈 オーディエンス分析が完了しました。年代別・性別・興味関心別の詳細なエンゲージメントパターンを分析しました。');
        }, 3000);
    }, 500);
}

function performancePrediction() {
    addMessage('user', 'パフォーマンス予測');
    
    setTimeout(() => {
        addMessage('bot', '🔮 AIによるパフォーマンス予測を実行中...');
        
        setTimeout(() => {
            addMessage('bot', '📊 予測分析が完了しました。提案した改善案を適用した場合の詳細なパフォーマンス予測をお示しします。ROI向上率は+45%と予測されます。');
            
            setTimeout(() => {
                continueAfterPrediction();
            }, 2000);
        }, 3000);
    }, 500);
}

// Auto-continue functions
function autoGenerateImprovements() {
    addMessage('bot', '💡 自動的に改善提案を生成します...');
    
    setTimeout(() => {
        generateImprovements();
    }, 1000);
}

function autoGenerateDetailedPlan() {
    addMessage('bot', '📋 詳細な改善プランを自動生成します...');
    
    setTimeout(() => {
        generateDetailedPlan();
    }, 1000);
}

function continueAfterPrediction() {
    addMessage('bot', 'これらの予測結果を基に、実装計画を作成しますか？');
    
    setTimeout(() => {
        const content = `
            <div class="implementation-options">
                <button class="impl-btn" onclick="createImplementationPlan()">📅 実装計画を作成</button>
                <button class="impl-btn" onclick="scheduleReview()">📊 定期レビューを設定</button>
                <button class="impl-btn" onclick="finalizeAnalysis()">✅ 分析を完了</button>
            </div>
        `;
        addMessage('bot', content, true);
        
        // Auto-continue after 6 seconds
        setTimeout(() => {
            autoCreateImplementationPlan();
        }, 6000);
    }, 1500);
}

function autoCreateImplementationPlan() {
    addMessage('bot', '📅 自動的に実装計画を作成します...');
    
    setTimeout(() => {
        createImplementationPlan();
    }, 1000);
}

function createImplementationPlan() {
    addMessage('user', '実装計画を作成してください');
    
    setTimeout(() => {
        addMessage('bot', '📋 実装計画を作成中...');
        
        setTimeout(() => {
            addMessage('bot', '✅ 実装計画が完成しました！');
            
            const planContent = `
                <div class="implementation-plan">
                    <h4>📅 改善実装計画</h4>
                    
                    <div class="timeline">
                        <div class="timeline-item">
                            <div class="timeline-date">Week 1</div>
                            <div class="timeline-content">
                                <h5>フォーマット変更</h5>
                                <p>既存クリエイティブを9:16縦型に変更</p>
                                <div class="timeline-status">準備中</div>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-date">Week 2</div>
                            <div class="timeline-content">
                                <h5>ライフスタイル要素追加</h5>
                                <p>日常シーンでの商品使用を描写</p>
                                <div class="timeline-status">計画中</div>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-date">Week 3</div>
                            <div class="timeline-content">
                                <h5>ユーザー証言組み込み</h5>
                                <p>実際のレビューとビフォーアフター追加</p>
                                <div class="timeline-status">待機中</div>
                            </div>
                        </div>
                        
                        <div class="timeline-item">
                            <div class="timeline-date">Week 4</div>
                            <div class="timeline-content">
                                <h5>A/Bテスト開始</h5>
                                <p>改善版vs現行版の比較テスト</p>
                                <div class="timeline-status">予定</div>
                            </div>
                        </div>
                    </div>
                </div>
            `;
            
            showRightPanel('実装計画', planContent);
            
            setTimeout(() => {
                addMessage('bot', '実装計画に沿って進めていきますか？それとも、他にご質問はございますか？');
                
                setTimeout(() => {
                    showFinalConversationOptions();
                }, 1500);
            }, 1000);
        }, 3000);
    }, 500);
}

function scheduleReview() {
    addMessage('user', '定期レビューを設定します');
    
    setTimeout(() => {
        addMessage('bot', '📊 定期レビューを設定しました。\n\n• 週次パフォーマンスレビュー\n• 月次改善効果測定\n• 四半期戦略見直し\n\n各レビューポイントで自動通知をお送りします。');
        
        setTimeout(() => {
            continueAfterSchedule();
        }, 2000);
    }, 500);
}

function continueAfterSchedule() {
    addMessage('bot', '他にサポートが必要な分析や改善提案はございますか？');
    
    setTimeout(() => {
        showFinalConversationOptions();
    }, 1000);
}

function finalizeAnalysis() {
    addMessage('user', '分析を完了します');
    
    setTimeout(() => {
        addMessage('bot', '✅ 本日の分析セッションを完了いたします。\n\n📊 実施した分析：\n• トレンド分析（523件の広告）\n• 比較分析\n• 改善提案生成\n• 実装計画作成\n\n📄 すべての結果はレポートとして保存されました。\n\nまたのご利用をお待ちしております！');
        
        setTimeout(() => {
            addMessage('bot', '🔄 新しい分析を開始する場合は、画面上部の機能ボタンからお選びください。');
        }, 2000);
    }, 500);
}

function showFinalConversationOptions() {
    const content = `
        <div class="final-conversation-options">
            <button class="final-option-btn" onclick="startNewTrendAnalysis()">🔍 新しいトレンド分析</button>
            <button class="final-option-btn" onclick="analyzeCompetitors()">🏢 競合分析を実行</button>
            <button class="final-option-btn" onclick="optimizeExistingCampaigns()">⚡ 既存キャンペーン最適化</button>
            <button class="final-option-btn" onclick="finalizeAnalysis()">✅ セッション終了</button>
        </div>
    `;
    addMessage('bot', content, true);
    
    // Auto-finalize after 10 seconds if no action
    setTimeout(() => {
        addMessage('bot', '⏰ 自動的にセッションを終了します...');
        setTimeout(() => {
            finalizeAnalysis();
        }, 2000);
    }, 10000);
}

function startNewTrendAnalysis() {
    addMessage('user', '新しいトレンド分析を開始します');
    
    setTimeout(() => {
        addMessage('bot', '🔍 新しいトレンド分析を開始します。どのようなキーワードで分析しますか？');
        
        setTimeout(() => {
            const content = `
                <div class="keyword-suggestions">
                    <p>人気のキーワード候補：</p>
                    <button class="keyword-btn" onclick="analyzeKeyword('skincare')">skincare</button>
                    <button class="keyword-btn" onclick="analyzeKeyword('fashion')">fashion</button>
                    <button class="keyword-btn" onclick="analyzeKeyword('fitness')">fitness</button>
                    <button class="keyword-btn" onclick="analyzeKeyword('food')">food</button>
                </div>
            `;
            addMessage('bot', content, true);
        }, 1000);
    }, 500);
}

function analyzeKeyword(keyword) {
    addMessage('user', `キーワード「${keyword}」で分析します`);
    
    setTimeout(() => {
        addMessage('bot', `🔍 「${keyword}」に関連する広告を検索中...`);
        
        setTimeout(() => {
            addMessage('bot', `✅ 「${keyword}」で${Math.floor(Math.random() * 500) + 200}件の広告を発見しました。分析を開始します...`);
            
            // This would restart the trend analysis flow
            setTimeout(() => {
                respondToStartAnalysis();
            }, 2000);
        }, 2000);
    }, 500);
}

function analyzeCompetitors() {
    addMessage('user', '競合分析を実行してください');
    
    setTimeout(() => {
        addMessage('bot', '🏢 競合他社の広告戦略を分析中...');
        
        setTimeout(() => {
            addMessage('bot', '📊 競合分析が完了しました。主要競合3社の戦略パターンと差別化ポイントを特定しました。詳細な競合レポートを作成しますか？');
            
            setTimeout(() => {
                showFinalConversationOptions();
            }, 2000);
        }, 4000);
    }, 500);
}

function optimizeExistingCampaigns() {
    addMessage('user', '既存キャンペーンの最適化をお願いします');
    
    setTimeout(() => {
        addMessage('bot', '⚡ 既存キャンペーンの最適化分析を実行中...');
        
        setTimeout(() => {
            addMessage('bot', '📈 最適化分析が完了しました。3つのキャンペーンで改善機会を発見しました。詳細な最適化プランを作成しますか？');
            
            setTimeout(() => {
                showFinalConversationOptions();
            }, 2000);
        }, 3000);
    }, 500);
}

// ============================================
// FUNCTION 3: Meta AA Agent (Existing TrueLift)
// ============================================

function startMetaAAAgent() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    
    // Simulate user starting the conversation
    addMessage('user', 'クライアントから質問があります。広告のパフォーマンスについて分析をお願いします。');
    
    setTimeout(() => {
        // AI responds
        addMessage('bot', 'かしこまりました。Meta AA Agentが対応します。クライアントの知りたいことを詳しく教えてください。');
        
        setTimeout(() => {
            // Simulate user providing client question
            addMessage('user', 'Shiseidoのキャンペーンで、デジタル広告がオフライン売上にどの程度貢献しているか知りたいとのことです。TrueLift分析をお願いします。');
            
            setTimeout(() => {
                // Start the analysis process
                respondToShiseidoQuestion();
            }, 1500);
        }, 1500);
    }, 1000);
}

function respondToClientQuestion() {
    // Step 2: AI response (after user mentions client question)
    addMessage('bot', 'かしこまりました。Meta AA Agentが対応します。クライアントの知りたいことを詳しく教えてください。');
}

function respondToShiseidoQuestion() {
    // Step 4: Requirements analysis agent (after user provides Shiseido question)
    addMessage('bot', '🤖 要件定義エージェント が分析中...');
    
    setTimeout(() => {
        showRequirementsAnalysis();
    }, 2000);
}

function showRequirementsAnalysis() {
    // Step 5: Requirements analysis result (automatic)
    const content = `
        <div class="requirements-analysis">
            <h4>📋 要件定義分析結果</h4>
            <div class="analysis-item">
                <strong>クライアント:</strong> Shiseido
            </div>
            <div class="analysis-item">
                <strong>分析目的:</strong> デジタル広告のオフライン売上への貢献度測定
            </div>
            <div class="analysis-item">
                <strong>推奨分析手法:</strong> TrueLift分析（Meta Advanced Analytics）
            </div>
            <div class="analysis-item">
                <strong>必要データ:</strong> 
                <ul>
                    <li>Meta広告配信データ</li>
                    <li>オフライン売上データ（POS/店舗）</li>
                    <li>顧客ID連携データ</li>
                </ul>
            </div>
            <div class="analysis-item">
                <strong>分析期間:</strong> キャンペーン終了後30日間
            </div>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(() => {
        // Step 6: Ask for confirmation (manual - waits for user)
        addMessage('bot', 'この分析方針でよろしいですか？');
        
        setTimeout(() => {
            showAnalysisConfirmation();
        }, 1000);
    }, 1500);
}

function showAnalysisConfirmation() {
    const content = `
        <div class="confirmation-buttons">
            <button class="confirm-btn" onclick="confirmAnalysisApproach()">はい、その分析でお願いします</button>
            <button class="modify-btn" onclick="modifyAnalysisApproach()">修正が必要です</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function confirmAnalysisApproach() {
    // Button click triggers analysis confirmation
    addMessage('user', 'はい、その分析でお願いします');
    
    setTimeout(() => {
        respondToAnalysisConfirmation();
    }, 500);
}

function respondToAnalysisConfirmation() {
    // Step 8: Product information check (after user confirms analysis)
    addMessage('bot', '🤖 要件定義エージェント が商品情報を確認中...');
    
    setTimeout(() => {
        showProductInformation();
    }, 2000);
}

function showProductInformation() {
    // Step 9: Product information confirmation (automatic)
    const content = `
        <div class="product-information">
            <h4>📦 商品情報確認</h4>
            <div class="product-details">
                <div class="product-item">
                    <strong>ブランド:</strong> Shiseido
                </div>
                <div class="product-item">
                    <strong>商品カテゴリ:</strong> スキンケア・化粧品
                </div>
                <div class="product-item">
                    <strong>主要商品:</strong> 
                    <ul>
                        <li>アルティミューン パワライジング コンセントレート</li>
                        <li>エリクシール シュペリエル リフトモイスト</li>
                        <li>HAKU メラノフォーカスZ</li>
                    </ul>
                </div>
                <div class="product-item">
                    <strong>販売チャネル:</strong> 百貨店、ドラッグストア、オンライン
                </div>
                <div class="product-item">
                    <strong>ターゲット:</strong> 女性 25-55歳
                </div>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(() => {
        // Step 10: Ask for product info confirmation (manual - waits for user)
        addMessage('bot', 'この商品情報で正しいですか？');
        
        setTimeout(() => {
            showProductConfirmation();
        }, 1000);
    }, 1500);
}

function showProductConfirmation() {
    const content = `
        <div class="confirmation-buttons">
            <button class="confirm-btn" onclick="confirmProductInfo()">はい、正しいです</button>
            <button class="modify-btn" onclick="modifyProductInfo()">修正が必要です</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function confirmProductInfo() {
    // Button click triggers product info confirmation
    addMessage('user', 'はい、正しいです');
    
    setTimeout(() => {
        respondToProductConfirmation();
    }, 500);
}

function respondToProductConfirmation() {
    // Step 12: Data preparation agent (after user confirms product info)
    addMessage('bot', '🤖 データ準備エージェント がデータソースを確認中...');
    
    setTimeout(() => {
        showDataSourceRecommendations();
    }, 2000);
}

function showDataSourceRecommendations() {
    // Step 13: Data source recommendations (automatic)
    const content = `
        <div class="data-source-recommendations">
            <h4>📊 推奨データソース</h4>
            <div class="data-source-list">
                <div class="data-source-item">
                    <div class="source-icon">📱</div>
                    <div class="source-info">
                        <div class="source-name">Meta広告データ</div>
                        <div class="source-desc">配信データ、インプレッション、クリック</div>
                        <div class="source-status">✅ 利用可能</div>
                    </div>
                </div>
                
                <div class="data-source-item">
                    <div class="source-icon">🏪</div>
                    <div class="source-info">
                        <div class="source-name">Tobirasプラットフォーム</div>
                        <div class="source-desc">オフライン購買データ統合</div>
                        <div class="source-status">✅ 利用可能</div>
                    </div>
                </div>
                
                <div class="data-source-item">
                    <div class="source-icon">🛒</div>
                    <div class="source-info">
                        <div class="source-name">Yahoo!ショッピング データ</div>
                        <div class="source-desc">オンライン購買履歴</div>
                        <div class="source-status">✅ 推奨</div>
                    </div>
                </div>
                
                <div class="data-source-item">
                    <div class="source-icon">🛍️</div>
                    <div class="source-info">
                        <div class="source-name">Rakuten データ</div>
                        <div class="source-desc">オンライン購買履歴</div>
                        <div class="source-status">⚡ 代替案</div>
                    </div>
                </div>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(() => {
        // Step 14: Ask for data source confirmation (manual - waits for user)
        addMessage('bot', 'この推奨データソースでよろしいですか？');
        
        setTimeout(() => {
            showDataSourceConfirmation();
        }, 1000);
    }, 1500);
}

function showDataSourceConfirmation() {
    const content = `
        <div class="confirmation-buttons">
            <button class="confirm-btn" onclick="confirmDataSources()">はい、推奨通りでお願いします</button>
            <button class="modify-btn" onclick="modifyDataSources()">データソースを変更したいです</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function confirmDataSources() {
    // Button click triggers data source confirmation
    addMessage('user', 'はい、推奨通りでお願いします');
    
    setTimeout(() => {
        respondToDataSourceConfirmation();
    }, 500);
}

function respondToDataSourceConfirmation() {
    // Step 16: Tobiras platform confirmation (after user confirms data sources)
    addMessage('bot', 'Tobirasプラットフォーム内で、現在Yahoo!ショッピングのデータセットを使用予定です。このまま進めてよろしいですか？');
    
    setTimeout(() => {
        showTobirasConfirmation();
    }, 1000);
}

function showTobirasConfirmation() {
    const content = `
        <div class="tobiras-options">
            <button class="confirm-btn" onclick="proceedWithYahoo()">Yahoo!ショッピングで進める</button>
            <button class="switch-btn" onclick="switchToRakuten()">Rakutenに切り替える</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function switchToRakuten() {
    // Button click triggers Rakuten switch
    addMessage('user', 'Tobirasの中でRakutenのデータセットに切り替えてください。');
    
    setTimeout(() => {
        respondToDatasetSwitch();
    }, 500);
}

function respondToDatasetSwitch() {
    // Step 18: Data preparation agent switching (after user requests Rakuten)
    addMessage('bot', '🤖 データ準備エージェント: 承知しました。Tobiras内のデータセットをYahoo!ショッピングからRakutenに変更します...');
    
    setTimeout(() => {
        // Step 19: Switch confirmation (automatic)
        addMessage('bot', '✅ Tobiras > Rakutenデータセットに切り替えました。');
        
        setTimeout(() => {
            showAnalysisSetupConfirmation();
        }, 1000);
    }, 2000);
}

function proceedWithYahoo() {
    // Button click triggers Yahoo choice
    addMessage('user', 'Yahoo!ショッピングで進めます');
    
    setTimeout(() => {
        respondToYahooChoice();
    }, 500);
}

function respondToYahooChoice() {
    showAnalysisSetupConfirmation();
}

function showAnalysisSetupConfirmation() {
    // Step 20: Analysis setup confirmation (automatic)
    const content = `
        <div class="analysis-setup">
            <h4>🔧 分析セットアップ完了</h4>
            <div class="setup-summary">
                <div class="setup-item">✅ クライアント要件: 確認済み</div>
                <div class="setup-item">✅ 商品情報: 確認済み</div>
                <div class="setup-item">✅ データソース: 設定済み</div>
                <div class="setup-item">✅ 分析手法: TrueLift分析</div>
                <div class="setup-item">✅ 実行環境: Meta Advanced Analytics</div>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(() => {
        // Step 21: Ask to start analysis (manual - waits for user)
        addMessage('bot', '分析を開始しますか？');
        
        setTimeout(() => {
            showAnalysisStartConfirmation();
        }, 1000);
    }, 1500);
}

function showAnalysisStartConfirmation() {
    const content = `
        <div class="start-confirmation">
            <button class="start-btn" onclick="startTrueLiftAnalysisExecution()">はい、開始してください</button>
            <button class="postpone-btn" onclick="postponeAnalysis()">後で実行します</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function startTrueLiftAnalysisExecution() {
    // Button click triggers analysis start
    addMessage('user', 'はい、開始してください');
    
    setTimeout(() => {
        respondToAnalysisStart();
    }, 500);
}

function respondToAnalysisStart() {
    // Step 23: Analysis start (after user confirms start)
    addMessage('bot', '🚀 分析を開始します...');
    
    setTimeout(() => {
        // Step 24: Analysis progress (automatic)
        showAnalysisProgress();
    }, 1000);
}

function showAnalysisProgress() {
    const progressMessages = [
        '📊 Meta Advanced Analyticsに接続中...',
        '🔗 Tobirasデータソースと連携中...',
        '📈 TrueLift統計モデルを実行中...',
        '🧮 インクリメンタリティを計算中...',
        '📋 結果を集計中...'
    ];
    
    let messageIndex = 0;
    
    function showNextProgress() {
        if (messageIndex < progressMessages.length) {
            addMessage('bot', progressMessages[messageIndex]);
            messageIndex++;
            setTimeout(showNextProgress, 2000);
        } else {
            // Step 25: Analysis complete (automatic)
            setTimeout(() => {
                addMessage('bot', '✅ 分析が完了しました！');
                
                setTimeout(() => {
                    // Step 26: Report creation agent (automatic)
                    addMessage('bot', '🤖 レポート作成エージェント が結果をまとめています...');
                    
                    setTimeout(() => {
                        // Step 27: Show complete report (automatic)
                        showCompleteTrueLiftReport();
                    }, 3000);
                }, 1500);
            }, 1000);
        }
    }
    
    showNextProgress();
}

function showCompleteTrueLiftReport() {
    const content = `
        <div class="complete-truelift-report">
            <h3>📊 TrueLift分析レポート - Shiseido</h3>
            
            <div class="executive-summary">
                <h4>🎯 エグゼクティブサマリー</h4>
                <div class="key-finding">
                    <div class="finding-metric">
                        <span class="metric-label">インクリメンタルリフト</span>
                        <span class="metric-value">+18.5%</span>
                    </div>
                    <p>Meta広告に接触したユーザーは、非接触ユーザーと比較して18.5%高い購買率を示しました。</p>
                </div>
            </div>
            
            <div class="detailed-results">
                <h4>📈 詳細結果</h4>
                <div class="results-grid">
                    <div class="result-item">
                        <span class="result-label">統計的信頼度</span>
                        <span class="result-value">95%</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">インクリメンタル売上</span>
                        <span class="result-value">¥156,890,000</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">インクリメンタル顧客数</span>
                        <span class="result-value">2,847人</span>
                    </div>
                    <div class="result-item">
                        <span class="result-label">インクリメンタルCPA</span>
                        <span class="result-value">¥12,450</span>
                    </div>
                </div>
            </div>
            
            <div class="segment-analysis">
                <h4>👥 セグメント別分析</h4>
                <div class="segment-item">
                    <span class="segment-name">女性 25-34歳</span>
                    <span class="segment-lift">+22.1%</span>
                </div>
                <div class="segment-item">
                    <span class="segment-name">女性 35-44歳</span>
                    <span class="segment-lift">+19.8%</span>
                </div>
                <div class="segment-item">
                    <span class="segment-name">女性 45-54歳</span>
                    <span class="segment-lift">+15.2%</span>
                </div>
            </div>
            
            <div class="methodology">
                <h4>🔬 分析手法</h4>
                <ul>
                    <li>Meta Advanced Analytics TrueLift分析</li>
                    <li>Tobirasプラットフォーム経由でRakutenデータ連携</li>
                    <li>統制群・実験群による因果推論</li>
                    <li>分析期間: キャンペーン終了後30日間</li>
                    <li>サンプルサイズ: 254,380人</li>
                </ul>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(() => {
        // Step 28: Final message and options (automatic)
        addMessage('bot', '📋 以上が分析レポートです。クライアントへの報告資料として、PDFでエクスポートすることも可能です。他にご質問はございますか？');
        
        setTimeout(() => {
            showFinalOptions();
        }, 1000);
    }, 2000);
}

function showFinalOptions() {
    const content = `
        <div class="final-options">
            <button class="export-btn" onclick="exportTrueLiftReportPDF()">📄 PDFでエクスポート</button>
            <button class="schedule-btn" onclick="scheduleFollowUp()">📅 フォローアップをスケジュール</button>
            <button class="new-analysis-btn" onclick="startNewAnalysis()">🔄 新しい分析を開始</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function exportTrueLiftReportPDF() {
    addMessage('bot', '📄 TrueLift分析レポートをPDF形式で生成しました。クライアント向けの詳細レポートがダウンロード可能です。');
}

function scheduleFollowUp() {
    addMessage('bot', '📅 4週間後にフォローアップ分析をスケジュールしました。継続的な効果測定を実施します。');
}

function startNewAnalysis() {
    addMessage('bot', '🔄 新しい分析を開始します。どのようなご要件でしょうか？');
}

function modifyAnalysisApproach() {
    addMessage('user', '修正が必要です');
    
    setTimeout(() => {
        addMessage('bot', '承知しました。どの部分を修正いたしましょうか？');
    }, 1000);
}

function modifyProductInfo() {
    addMessage('user', '修正が必要です');
    
    setTimeout(() => {
        addMessage('bot', '承知しました。商品情報のどの部分を修正いたしましょうか？');
    }, 1000);
}

function modifyDataSources() {
    addMessage('user', 'データソースを変更したいです');
    
    setTimeout(() => {
        addMessage('bot', '承知しました。どのデータソースを変更いたしましょうか？');
    }, 1000);
}

function postponeAnalysis() {
    addMessage('user', '後で実行します');
    
    setTimeout(() => {
        addMessage('bot', '承知しました。分析設定は保存されました。いつでも実行可能です。');
    }, 1000);
}
// Right Panel Functions
function showRightPanel(title, content) {
    const rightPanel = document.getElementById('right-panel');
    const rightPanelTitle = document.getElementById('right-panel-title');
    const rightPanelContent = document.getElementById('right-panel-content');
    const mainChatScreen = document.getElementById('main-chat-screen');
    
    rightPanelTitle.textContent = title;
    rightPanelContent.innerHTML = content;
    
    mainChatScreen.classList.add('with-panel');
    rightPanel.style.display = 'flex';
}

function closeRightPanel() {
    const rightPanel = document.getElementById('right-panel');
    const mainChatScreen = document.getElementById('main-chat-screen');
    
    mainChatScreen.classList.remove('with-panel');
    rightPanel.style.display = 'none';
}

function showAnalysisReport(title, content) {
    showRightPanel(title, content);
}

// Ad Selection Functions
let selectedAds = [];

function selectAdCard(index) {
    const adCard = document.querySelector(`[data-ad-index="${index}"]`);
    const selectedCount = document.getElementById('selected-count');
    const continueBtn = document.getElementById('continue-btn');
    
    if (adCard.classList.contains('selected')) {
        // Deselect
        adCard.classList.remove('selected');
        selectedAds = selectedAds.filter(i => i !== index);
    } else {
        // Select (no limit)
        adCard.classList.add('selected');
        selectedAds.push(index);
    }
    
    // Update counter and button
    selectedCount.textContent = `${selectedAds.length} 選択済み`;
    continueBtn.disabled = selectedAds.length === 0;
    
    if (selectedAds.length > 0) {
        continueBtn.textContent = '分析を開始';
        continueBtn.style.background = '#28a745';
    } else {
        continueBtn.textContent = '広告を選択してください';
        continueBtn.style.background = '#ccd0d5';
    }
}

function proceedWithSelectedAds() {
    if (selectedAds.length === 0) return;
    
    // Wait for user to manually input: "広告カード X、Y を選択しました"
    // Then the router will call respondToAdSelection()
}

// These functions are available for manual triggering when ready
function startTrendAnalysisNow() {
    addMessage('bot', '🤖 AIがトレンド分析を実行中...');
    
    setTimeout(() => {
        showTrendAnalysis();
    }, 2000);
}
function cancelAnalysisNow() {
    addMessage('bot', '❌ 分析をキャンセルしました。他にご質問はございますか？');
    // Reset selection
    selectedAds = [];
    const selectedCards = document.querySelectorAll('.detailed-ad-card.selected');
    selectedCards.forEach(card => card.classList.remove('selected'));
    const selectedCount = document.getElementById('selected-count');
    const continueBtn = document.getElementById('continue-btn');
    if (selectedCount) selectedCount.textContent = '0 選択済み';
    if (continueBtn) {
        continueBtn.disabled = true;
        continueBtn.textContent = '広告を選択してください';
        continueBtn.style.background = '#ccd0d5';
    }
}

// Manual continue function - call this when ready to proceed to step 7
function manualContinueToTrendAnalysis() {
    addMessage('bot', '🤖 AIがトレンド分析を実行中...');
    
    setTimeout(() => {
        showTrendAnalysis();
    }, 2000);
}

// Alternative: Show action buttons manually when ready
function showTrendAnalysisOptions() {
    const content = `
        <p>✅ ${selectedAds.length}件の広告を選択いただきました。</p>
        <div class="action-buttons">
            <button class="action-btn" onclick="startTrendAnalysisNow()">📊 トレンド分析を開始</button>
            <button class="action-btn secondary" onclick="cancelAnalysisNow()">❌ キャンセル</button>
        </div>
    `;
    addMessage('bot', content, true);
}

// Filtering Functions
function addEventListenersToFilters() {
    const checkboxes = document.querySelectorAll('.filter-checkbox input[type="checkbox"]');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', updateFilterCount);
    });
}

function updateFilterCount() {
    const checkboxes = document.querySelectorAll('.filter-checkbox input[type="checkbox"]:checked');
    let totalCount = 0;
    
    // Calculate filtered count based on selected filters
    const selectedFilters = Array.from(checkboxes).map(cb => cb.value);
    
    // Simulate filtering logic
    if (selectedFilters.includes('video') && selectedFilters.includes('high')) {
        totalCount += 45;
    }
    if (selectedFilters.includes('image') && selectedFilters.includes('high')) {
        totalCount += 28;
    }
    if (selectedFilters.includes('carousel') && selectedFilters.includes('high')) {
        totalCount += 16;
    }
    if (selectedFilters.includes('video') && selectedFilters.includes('medium')) {
        totalCount += 89;
    }
    if (selectedFilters.includes('image') && selectedFilters.includes('medium')) {
        totalCount += 67;
    }
    if (selectedFilters.includes('carousel') && selectedFilters.includes('medium')) {
        totalCount += 23;
    }
    
    // Apply time and region filters
    if (selectedFilters.includes('recent')) {
        totalCount = Math.floor(totalCount * 0.3);
    } else if (selectedFilters.includes('month')) {
        totalCount = Math.floor(totalCount * 0.7);
    }
    
    if (selectedFilters.includes('japan')) {
        totalCount = Math.floor(totalCount * 0.9);
    }
    
    // Ensure minimum count
    totalCount = Math.max(totalCount, 12);
    
    const countElement = document.getElementById('filtered-count');
    if (countElement) {
        countElement.textContent = totalCount;
        
        // Update recommendation based on count
        const recommendation = document.querySelector('.filter-recommendation');
        if (recommendation) {
            if (totalCount > 100) {
                recommendation.innerHTML = '⚠️ 推奨: 結果が多すぎます。さらに絞り込むことをお勧めします';
                recommendation.style.color = '#d32f2f';
            } else if (totalCount < 10) {
                recommendation.innerHTML = '⚠️ 注意: 結果が少なすぎる可能性があります。フィルターを緩めることを検討してください';
                recommendation.style.color = '#f57c00';
            } else {
                recommendation.innerHTML = '💡 推奨: 高品質な分析のため、20-50件程度に絞り込むことをお勧めします';
                recommendation.style.color = '#388e3c';
            }
        }
    }
}

function applyFiltersAndShowResults() {
    const checkboxes = document.querySelectorAll('.filter-checkbox input[type="checkbox"]:checked');
    const selectedFilters = Array.from(checkboxes).map(cb => cb.value);
    const filteredCount = document.getElementById('filtered-count').textContent;
    
    addMessage('user', 'フィルターを適用して結果を表示します');
    
    setTimeout(() => {
        addMessage('bot', `🔍 フィルターを適用しました。${filteredCount}件の広告に絞り込まれました。`);
        
        setTimeout(() => {
            addMessage('bot', '📊 フィルタリングされた結果を右側のパネルで確認してください。分析したい広告を選択できます。');
            
            setTimeout(() => {
                showFilteredAdLibraryResults(selectedFilters, filteredCount);
            }, 1000);
        }, 1000);
    }, 500);
}

function skipFilteringShowAll() {
    addMessage('user', 'フィルターをスキップして全件表示します');
    
    setTimeout(() => {
        addMessage('bot', '⏭️ フィルターをスキップしました。全523件の検索結果を表示します。');
        
        setTimeout(() => {
            showAdLibraryResults();
        }, 1000);
    }, 500);
}

function applyRecommendedFilters() {
    addMessage('user', '推奨フィルターを適用します');
    
    setTimeout(() => {
        addMessage('bot', '⭐ 推奨フィルターを適用しました：高エンゲージメント + 最近1ヶ月 + 日本地域');
        
        setTimeout(() => {
            addMessage('bot', '📊 42件の高品質な広告に絞り込まれました。右側のパネルで確認してください。');
            
            setTimeout(() => {
                showFilteredAdLibraryResults(['video', 'image', 'high', 'month', 'japan'], '42');
            }, 1000);
        }, 1000);
    }, 500);
}

function showFilteredAdLibraryResults(filters, count) {
    const adResults = `
        <div class="ad-library-results filtered">
            <div class="search-header">
                <h4>「lipstick」フィルター済み結果 (${count}件)</h4>
                <div class="applied-filters">
                    <span class="filter-tag">🔍 フィルター適用済み</span>
                    ${generateFilterTags(filters)}
                </div>
                <div class="filter-options">
                    <select class="filter-select">
                        <option>すべて</option>
                        <option>動画広告</option>
                        <option>画像広告</option>
                        <option>カルーセル</option>
                    </select>
                    <select class="sort-select" onchange="sortSearchResults(this.value)">
                        <option value="newest">新しい順</option>
                        <option value="oldest">古い順</option>
                        <option value="engagement">エンゲージメント順</option>
                    </select>
                    <button class="modify-filters-btn" onclick="showFilteringOptions()">フィルター変更</button>
                </div>
            </div>
            
            <div class="sort-info">
                <span class="sort-indicator">📅 新しい順で表示中</span>
                <div class="quick-sort-buttons">
                    <button class="quick-sort-btn" onclick="sortByDateNewestFirst()" title="新しい順">📅↓</button>
                    <button class="quick-sort-btn" onclick="sortByDateOldestFirst()" title="古い順">📅↑</button>
                </div>
            </div>
            
            <div class="filtering-summary">
                <div class="summary-stats">
                    <div class="stat-item">
                        <span class="stat-number">${count}</span>
                        <span class="stat-label">フィルター済み</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">523</span>
                        <span class="stat-label">総件数</span>
                    </div>
                    <div class="stat-item">
                        <span class="stat-number">${Math.round((count/523)*100)}%</span>
                        <span class="stat-label">絞り込み率</span>
                    </div>
                </div>
            </div>
            
            <div class="ad-grid" id="ad-grid-container">
                ${generateFilteredAdCards(filters)}
            </div>
            
            <div class="selection-controls">
                <div class="selection-info">
                    <span id="selected-count">0 選択済み</span>
                </div>
                <button id="continue-btn" class="continue-btn" onclick="confirmAdSelection()" disabled>
                    広告を選択してください
                </button>
            </div>
        </div>
    `;
    
    showRightPanel('フィルター済み検索結果', adResults);
    
    // Initialize sorting
    setTimeout(() => {
        addMessage('bot', '✨ フィルタリングが完了しました。高品質な広告のみが表示されています。分析したい広告を選択してください。');
    }, 500);
}

function generateFilterTags(filters) {
    const filterLabels = {
        'video': '動画',
        'image': '画像', 
        'carousel': 'カルーセル',
        'high': '高エンゲージメント',
        'medium': '中エンゲージメント',
        'low': '低エンゲージメント',
        'recent': '最近1週間',
        'month': '最近1ヶ月',
        'quarter': '最近3ヶ月',
        'japan': '日本',
        'asia': 'アジア太平洋',
        'global': 'グローバル'
    };
    
    return filters.map(filter => 
        `<span class="filter-tag active">${filterLabels[filter] || filter}</span>`
    ).join('');
}

function generateFilteredAdCards(filters) {
    // Generate ads based on applied filters
    const filteredAds = [
        { 
            title: 'Premium Matte Lipstick Collection', 
            brand: 'Luxury Beauty Co.', 
            engagement: '18.2K', 
            type: 'video',
            date: '2024-11-16',
            dateDisplay: '2024年11月16日',
            quality: 'high'
        },
        { 
            title: 'Long-Lasting Lip Color Pro', 
            brand: 'Professional Makeup', 
            engagement: '15.8K', 
            type: 'carousel',
            date: '2024-11-15',
            dateDisplay: '2024年11月15日',
            quality: 'high'
        },
        { 
            title: 'Natural Organic Lip Tint', 
            brand: 'Eco Beauty Brand', 
            engagement: '12.4K', 
            type: 'image',
            date: '2024-11-14',
            dateDisplay: '2024年11月14日',
            quality: 'high'
        },
        { 
            title: 'Bold Statement Lipstick', 
            brand: 'Trendy Cosmetics', 
            engagement: '14.1K', 
            type: 'video',
            date: '2024-11-13',
            dateDisplay: '2024年11月13日',
            quality: 'high'
        },
        { 
            title: 'Glossy Finish Lip Collection', 
            brand: 'Shine Beauty Pro', 
            engagement: '11.7K', 
            type: 'carousel',
            date: '2024-11-12',
            dateDisplay: '2024年11月12日',
            quality: 'high'
        },
        { 
            title: 'Waterproof Lip Color', 
            brand: 'Active Beauty', 
            engagement: '13.3K', 
            type: 'image',
            date: '2024-11-11',
            dateDisplay: '2024年11月11日',
            quality: 'high'
        }
    ];
    
    return filteredAds.map((ad, index) => `
        <div class="detailed-ad-card filtered-card" data-ad-index="${index}" onclick="selectAdCard(${index})">
            <div class="ad-thumbnail">
                <div class="ad-type-badge">${ad.type}</div>
                <div class="quality-badge">${ad.quality === 'high' ? '⭐' : ''}</div>
                <div class="ad-placeholder">📱</div>
            </div>
            <div class="ad-info">
                <div class="ad-title">${ad.title}</div>
                <div class="ad-brand">${ad.brand}</div>
                <div class="ad-engagement highlight-engagement">${ad.engagement} エンゲージメント</div>
                <div class="ad-date">${ad.dateDisplay}</div>
            </div>
            <div class="selection-indicator">
                <div class="checkbox"></div>
            </div>
        </div>
    `).join('');
}