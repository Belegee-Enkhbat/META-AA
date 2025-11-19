// ============================================
// FUNCTION 1: Media Operation Support AI × Optimization Score
// ============================================

let selectedAccountId = "379122459531219";

function startFunction1() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    
    // Reset global variables for clean state
    currentRecommendationIndex = 0;
    appliedRecommendations = [];
    rejectedRecommendations = [];
    processedRecommendationTypes = new Set();
    
    simulateUserMessage('最適化スコアを確認したいです');
    
    setTimeout(() => {
        addMessage('bot', 'かしこまりました。広告アカウントIDを選択してください。');
    }, 800);
    
    setTimeout(() => {
        showAccountSelector();
    }, 1500);
}

function showAccountSelector() {
    const content = `
        <div class="account-selector">
            <p>分析するアカウントを選択：</p>
            <select id="account-select" onchange="selectAccountId(this.value)">
                <option value="379122459531219">379122459531219 (履歴あり)</option>
                <option value="123456789012345">123456789012345 (履歴あり)</option>
                <option value="999999999999999">999999999999999 (履歴なし)</option>
            </select>
            <button class="confirm-btn" onclick="confirmAccountSelection()">確認</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function selectAccountId(accountId) {
    selectedAccountId = accountId;
}

function confirmAccountSelection() {
    simulateUserMessage(`アカウント ${selectedAccountId} を選択しました`);
    
    setTimeout(() => {
        addMessage('bot', 'データを取得中...');
    }, 500);
    
    setTimeout(() => {
        showOpportunityScoreResult();
    }, 1500);
}

// a) Show current opportunity score + recommendations
function showOpportunityScoreResult() {
    const historyData = getHistoricalData(selectedAccountId);
    const currentScore = historyData.length > 0 ? historyData[historyData.length - 1].score : 59;
    
    const content = `
        <div class="opportunity-score-display">
            <div class="score-circle">
                <svg width="120" height="120" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#e0e0e0" stroke-width="8"/>
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#0066cc" stroke-width="8" 
                            stroke-dasharray="339.3" stroke-dashoffset="${339.3 - (339.3 * currentScore / 100)}" 
                            transform="rotate(-90 60 60)"/>
                </svg>
                <div class="score-text">
                    <span class="score-num">${currentScore}</span>
                    <span class="score-label">ポイント</span>
                </div>
            </div>
            <div class="score-info">
                <h3>最適化スコア</h3>
                <p>パフォーマンスの向上に役立つ推奨事項を適用しましょう。</p>
                <p class="account-id">アカウントID: ${selectedAccountId}</p>
            </div>
        </div>
    `;
    
    addMessage('bot', content, true);
    
    setTimeout(() => {
        showRecommendations();
    }, 1500);
}

let currentRecommendationIndex = 0;
let appliedRecommendations = [];
let rejectedRecommendations = [];
let processedRecommendationTypes = new Set();

function showRecommendations() {
    addMessage('bot', '📋 推奨事項を一つずつ確認していきます：');
    
    setTimeout(() => {
        showNextRecommendation();
    }, 1000);
}

function showNextRecommendation() {
    const recs = metaAPIData.recommendations;
    
    // Get unique recommendation types
    const uniqueTypes = [...new Set(recs.map(rec => rec.type))];
    
    // Find the next unprocessed recommendation type
    let currentType = null;
    for (const type of uniqueTypes) {
        if (!processedRecommendationTypes.has(type)) {
            currentType = type;
            processedRecommendationTypes.add(type);
            break;
        }
    }
    
    if (!currentType) {
        showAppliedSummary();
        return;
    }
    
    // Get all recommendations of this type
    const typeRecs = recs.filter(rec => rec.type === currentType);
    const totalPoints = currentType === 'ADVANTAGE_PLUS_AUDIENCE' ? 8 : typeRecs.reduce((sum, rec) => sum + parseInt(rec.recommendation_content.opportunity_score_lift), 0);
    
    // Show simple recommendation first (like in your screenshot)
    const content = `
        <div class="simple-recommendation" data-type="${currentType}" id="rec-${currentType}">
            <div class="simple-rec-header">
                <div class="simple-rec-number">4</div>
                <div class="simple-rec-title clickable-title" onclick="expandRecommendation('${currentType}')">${recommendationTypeLabels[currentType]}</div>
                <span class="simple-rec-points">+${totalPoints}点</span>
            </div>
            
            <div class="simple-rec-description">
                <p>このクリエイティブで${recommendationTypeLabels[currentType]}機能を有効化し、AIによる自動最適化を実施します。</p>
            </div>
            
            <div class="simple-rec-reasons">
                <h5>理由：</h5>
                <ul>
                    <li>類似キャンペーンでCPA 18%削減を達成</li>
                    <li>リーチが平均35%拡大</li>
                    <li>手動ターゲティングの制約を超えた配信が可能</li>
                </ul>
            </div>
            
            <div class="expand-button-container">
                <button class="expand-details-btn" onclick="expandRecommendation('${currentType}')">
                    詳細を表示 ▼
                </button>
            </div>
            
            <div class="simple-rec-actions">
                <button class="simple-apply-btn" onclick="applySimpleRecommendation('${currentType}')">✓ 適用</button>
                <button class="simple-reject-btn" onclick="rejectSimpleRecommendation('${currentType}')">✗ 却下</button>
            </div>
        </div>
    `;
    
    addMessage('bot', content, true);
}

function expandRecommendation(type) {
    const recs = metaAPIData.recommendations;
    const typeRecs = recs.filter(rec => rec.type === type);
    
    // Create detailed breakdown for Advantage+ Audience specifically
    let detailedItems = [];
    if (type === 'ADVANTAGE_PLUS_AUDIENCE') {
        detailedItems = [
            {
                adSetNumber: 2,
                performanceType: "成果の見込み",
                improvement: "結果の単価を14.8%削減",
                subtitle: "Metaのテスト結果に基づく",
                originalIndex: recs.indexOf(typeRecs[0])
            },
            {
                adSetNumber: 2,
                performanceType: "成果の見込み", 
                improvement: "結果の単価を14.8%削減",
                subtitle: "Metaのテスト結果に基づく",
                originalIndex: recs.indexOf(typeRecs[1] || typeRecs[0])
            },
            {
                adSetNumber: 2,
                performanceType: "成果の見込み",
                improvement: "結果の単価を14.8%削減", 
                subtitle: "Metaのテスト結果に基づく",
                originalIndex: recs.indexOf(typeRecs[2] || typeRecs[0])
            },
            {
                adSetNumber: 1,
                performanceType: "あなたのようなビジネスの成果",
                improvement: "リンククリックの単価を25%削減",
                subtitle: "",
                originalIndex: recs.indexOf(typeRecs[3] || typeRecs[0])
            },
            {
                adSetNumber: 3,
                performanceType: "あなたのようなビジネスの成果", 
                improvement: "リンククリックの単価を25%削減",
                subtitle: "",
                originalIndex: recs.indexOf(typeRecs[4] || typeRecs[0])
            },
            {
                adSetNumber: 2,
                performanceType: "成果の見込み",
                improvement: "結果の単価を14.8%削減",
                subtitle: "Metaのテスト結果に基づく", 
                originalIndex: recs.indexOf(typeRecs[5] || typeRecs[0])
            }
        ];
    } else {
        // For other recommendation types, use the original data
        detailedItems = typeRecs.map((rec, index) => ({
            adSetNumber: index + 1,
            performanceType: "成果の見込み",
            improvement: rec.recommendation_content.lift_estimate,
            subtitle: "Metaのテスト結果に基づく",
            originalIndex: recs.indexOf(rec)
        }));
    }
    
    const totalPoints = type === 'ADVANTAGE_PLUS_AUDIENCE' ? 10 : typeRecs.reduce((sum, rec) => sum + parseInt(rec.recommendation_content.opportunity_score_lift), 0);
    
    simulateUserMessage('詳細を表示');
    
    setTimeout(() => {
        const content = `
            <div class="detailed-recommendation">
                <div class="rec-header-detailed">
                    <h4>${recommendationTypeLabels[type]}を利用することで、パフォーマンスが改善する可能性があります</h4>
                    <span class="rec-points-large">+${totalPoints}ポイント</span>
                </div>
                
                <div class="rec-description">
                    <p>${typeRecs[0].recommendation_content.body}</p>
                </div>
                
                <div class="rec-items-list">
                    ${detailedItems.map((item, index) => `
                        <div class="rec-item" data-rec-index="${item.originalIndex}">
                            <div class="rec-item-image">
                                <img src="data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHZpZXdCb3g9IjAgMCA0MCA0MCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHJlY3Qgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiByeD0iOCIgZmlsbD0iIzQyNjdCMiIvPgo8cGF0aCBkPSJNMTIgMjBMMTggMjZMMjggMTQiIHN0cm9rZT0id2hpdGUiIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+Cjwvc3ZnPgo=" alt="広告セット">
                            </div>
                            <div class="rec-item-content">
                                <div class="rec-item-header">
                                    <span class="rec-item-type">広告セット</span>
                                    <span class="rec-item-number">${item.adSetNumber}</span>
                                </div>
                                ${item.performanceType ? `<div class="rec-item-performance-type">${item.performanceType}</div>` : ''}
                                <div class="rec-item-title">${item.improvement}</div>
                                ${item.subtitle ? `<div class="rec-item-subtitle">${item.subtitle}</div>` : ''}
                            </div>
                            <div class="rec-item-actions">
                                <button class="preview-btn" onclick="previewRecommendationItem(${item.originalIndex})">プレビュー</button>
                                <button class="apply-item-btn" onclick="applyRecommendationItem(${item.originalIndex})">適用</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="rec-actions-detailed">
                    <button class="reject-all-btn" onclick="rejectAllRecommendationType('${type}')">すべて却下</button>
                    <button class="apply-all-btn" onclick="applyAllRecommendationType('${type}')">すべて適用</button>
                </div>
            </div>
        `;
        
        addMessage('bot', content, true);
    }, 1000);
}

function applySimpleRecommendation(type) {
    const typeRecs = metaAPIData.recommendations.filter(rec => rec.type === type);
    typeRecs.forEach(rec => {
        if (!appliedRecommendations.includes(rec)) {
            appliedRecommendations.push(rec);
        }
    });
    
    simulateUserMessage('適用');
    
    setTimeout(() => {
        addMessage('bot', `✅ 「${recommendationTypeLabels[type]}」を適用しました。`);
        
        setTimeout(() => {
            showNextRecommendation();
        }, 1500);
    }, 1000);
}

function rejectSimpleRecommendation(type) {
    const typeRecs = metaAPIData.recommendations.filter(rec => rec.type === type);
    typeRecs.forEach(rec => {
        if (!rejectedRecommendations.includes(rec)) {
            rejectedRecommendations.push(rec);
        }
    });
    
    simulateUserMessage('却下');
    
    setTimeout(() => {
        addMessage('bot', `❌ 「${recommendationTypeLabels[type]}」を却下しました。`);
        
        setTimeout(() => {
            showNextRecommendation();
        }, 1500);
    }, 1000);
}

function applySingleRecommendation(index) {
    const rec = metaAPIData.recommendations[index];
    appliedRecommendations.push(rec);
    
    simulateUserMessage('適用');
    
    setTimeout(() => {
        addMessage('bot', `✅ 「${recommendationTypeLabels[rec.type]}」を適用しました。`);
        currentRecommendationIndex++;
        
        setTimeout(() => {
            showNextRecommendation();
        }, 1000);
    }, 1000);
}

function rejectSingleRecommendation(index) {
    const rec = metaAPIData.recommendations[index];
    rejectedRecommendations.push(rec);
    
    simulateUserMessage('却下');
    
    setTimeout(() => {
        addMessage('bot', `❌ 「${recommendationTypeLabels[rec.type]}」を却下しました。`);
        currentRecommendationIndex++;
        
        setTimeout(() => {
            showNextRecommendation();
        }, 1000);
    }, 1000);
}

function previewRecommendationItem(index) {
    const rec = metaAPIData.recommendations[index];
    simulateUserMessage('プレビュー');
    
    setTimeout(() => {
        const content = `
            <div class="preview-modal">
                <h4>📋 プレビュー: ${recommendationTypeLabels[rec.type]}</h4>
                <div class="preview-content">
                    <p><strong>期待される効果:</strong> ${rec.recommendation_content.lift_estimate}</p>
                    <p><strong>影響する広告セット:</strong> ${rec.object_ids ? rec.object_ids.length : 1}件</p>
                    <p><strong>最適化スコア向上:</strong> +${rec.recommendation_content.opportunity_score_lift}点</p>
                    <div class="preview-details">
                        <h5>詳細:</h5>
                        <p>${rec.recommendation_content.body}</p>
                    </div>
                </div>
                <div class="preview-actions">
                    <button class="apply-preview-btn" onclick="applyRecommendationItem(${index})">この設定を適用</button>
                </div>
            </div>
        `;
        addMessage('bot', content, true);
    }, 800);
}

function applyRecommendationItem(index) {
    const rec = metaAPIData.recommendations[index];
    appliedRecommendations.push(rec);
    
    simulateUserMessage('適用');
    
    setTimeout(() => {
        addMessage('bot', `✅ 「${rec.recommendation_content.lift_estimate}」を適用しました。`);
        
        // Mark this item as applied in the UI
        const recItem = document.querySelector(`[data-rec-index="${index}"]`);
        if (recItem) {
            recItem.classList.add('applied');
            const applyBtn = recItem.querySelector('.apply-item-btn');
            if (applyBtn) {
                applyBtn.textContent = '適用済み';
                applyBtn.disabled = true;
            }
        }
    }, 1000);
}

function applyAllRecommendationType(type) {
    const typeRecs = metaAPIData.recommendations.filter(rec => rec.type === type);
    typeRecs.forEach(rec => {
        if (!appliedRecommendations.includes(rec)) {
            appliedRecommendations.push(rec);
        }
    });
    
    simulateUserMessage(`${recommendationTypeLabels[type]}をすべて適用`);
    
    setTimeout(() => {
        addMessage('bot', `✅ 「${recommendationTypeLabels[type]}」のすべての設定を適用しました。`);
        
        setTimeout(() => {
            showNextRecommendation();
        }, 1500);
    }, 1000);
}

function rejectAllRecommendationType(type) {
    const typeRecs = metaAPIData.recommendations.filter(rec => rec.type === type);
    typeRecs.forEach(rec => {
        if (!rejectedRecommendations.includes(rec)) {
            rejectedRecommendations.push(rec);
        }
    });
    
    simulateUserMessage(`${recommendationTypeLabels[type]}をすべて却下`);
    
    setTimeout(() => {
        addMessage('bot', `❌ 「${recommendationTypeLabels[type]}」のすべての設定を却下しました。`);
        
        setTimeout(() => {
            showNextRecommendation();
        }, 1500);
    }, 1000);
}

function applyRecommendation(index) {
    const rec = metaAPIData.recommendations[index];
    simulateUserMessage('適用します');
    
    setTimeout(() => {
        addMessage('bot', `✅ 適用完了\n\n${rec.recommendation_content.lift_estimate}`);
    }, 800);
}

// b) Ask if user wants to see historical data
function askAboutHistory() {
    const historyData = getHistoricalData(selectedAccountId);
    
    if (historyData.length === 0) {
        addMessage('bot', 'このアカウントには履歴データがありません。推奨事項を適用すると、今後の分析に活用できます。');
        return;
    }
    
    const content = `
        <p>このアカウントには過去のスコア履歴があります。履歴データを確認しますか？</p>
        <div class="action-buttons">
            <button class="action-btn" onclick="showHistoricalData()">📊 履歴データを表示</button>
            <button class="action-btn secondary" onclick="skipToAIAnalysis()">⏭️ スキップしてAI分析へ</button>
        </div>
    `;
    addMessage('bot', content, true);
}

// b) Show historical tracking data
function showHistoricalData() {
    simulateUserMessage('履歴データを表示してください');
    
    setTimeout(() => {
        const historyData = getHistoricalData(selectedAccountId);
        
        let content = `
            <div class="history-display">
                <h4>📊 スコア履歴</h4>
                <div class="history-chart">
                    ${historyData.map((data, index) => `
                        <div class="history-bar-item">
                            <div class="history-bar" style="height: ${data.score}%">
                                <span class="bar-value">${data.score}</span>
                            </div>
                            <span class="bar-date">${data.date}</span>
                        </div>
                    `).join('')}
                </div>
                
                <div class="history-details">
                    <h4>📝 履歴詳細</h4>
                    ${historyData.map(data => `
                        <div class="history-record">
                            <div class="record-date">${data.date}</div>
                            <div class="record-score">スコア: ${data.score}点</div>
                            <div class="record-settings">
                                <span>Advantage+: ${data.settings.advantagePlusAudience ? '✓' : '✗'}</span>
                                <span>Reels最適化: ${data.settings.reelsOptimization ? '✓' : '✗'}</span>
                            </div>
                            <div class="record-performance">
                                CTR: ${data.performance.ctr}% | CPA: ¥${data.performance.cpa} | ROAS: ${data.performance.roas}x
                            </div>
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
        
        addMessage('bot', content, true);
        
        setTimeout(() => {
            skipToAIAnalysis();
        }, 2000);
    }, 1000);
}

function skipToAIAnalysis() {
    simulateUserMessage('AI分析をお願いします');
    
    setTimeout(() => {
        performAIAnalysis();
    }, 800);
}

// c) AI analyzes historical data and gives recommendations
function performAIAnalysis() {
    addMessage('bot', '🤖 AIが履歴データを分析中...');
    
    setTimeout(() => {
        const aiInsights = getAIRecommendationsFromHistory(selectedAccountId, metaAPIData.recommendations);
        
        if (!aiInsights.hasHistory) {
            addMessage('bot', '履歴データが不足しているため、現在の推奨事項を適用してデータを蓄積することをお勧めします。');
            return;
        }
        
        const content = `
            <div class="ai-analysis-result">
                <h3>🤖 AI分析結果</h3>
                
                <div class="ai-summary">
                    <p><strong>過去の最高スコア:</strong> ${aiInsights.bestScore}点 (${aiInsights.bestDate})</p>
                    <p><strong>現在のスコア:</strong> ${aiInsights.currentScore}点</p>
                    <p><strong>改善可能性:</strong> +${aiInsights.bestScore - aiInsights.currentScore}点</p>
                </div>
                
                <div class="ai-insights">
                    <h4>💡 AIからの推奨</h4>
                    ${aiInsights.insights.map(insight => `
                        <div class="insight-card ${insight.type}">
                            <h5>${insight.title}</h5>
                            <p>${insight.description}</p>
                            <div class="insight-impact">${insight.impact}</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="next-campaign-recommendation">
                    <h4>🎯 次回キャンペーン設定の推奨</h4>
                    <p>過去のデータから、以下の設定が効果的です：</p>
                    <ul>
                        <li>✓ Advantage+ オーディエンスを有効化</li>
                        <li>✓ リール形式（9:16）を優先</li>
                        <li>✓ 予算最適化を自動化</li>
                    </ul>
                    <p class="ai-confidence">信頼度: 過去3回のキャンペーンで平均+15%のパフォーマンス向上を確認</p>
                </div>
            </div>
        `;
        
        addMessage('bot', content, true);
    }, 2500);
}

// Placeholder functions for Function 2 and 3
function startFunction2() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    addMessage('user', 'Variation Proposalを使いたいです');
    setTimeout(() => {
        addMessage('bot', 'Function 2は現在開発中です。');
    }, 800);
}

function startFunction3() {
    startTrueLiftAnalysis(); // Use existing TrueLift function
}


// ============================================
// FUNCTION 2: Variation Proposal ← Ad Creative Library API
// ============================================

function startFunction2() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    
    simulateUserMessage('広告のトレンド分析をしたいです');
    
    setTimeout(() => {
        addMessage('bot', 'かしこまりました。Ad Creative Library APIを使用してトレンド分析を行います。');
    }, 800);
    
    setTimeout(async () => {
        await simulateUserMessage('キーワード「lipstick」で検索します');
    }, 1800);
    
    setTimeout(() => {
        addMessage('bot', 'Ad Library APIで「lipstick」に関連する広告を検索中...');
    }, 2500);
    
    setTimeout(() => {
        showMockAdResults('lipstick');
    }, 3500);
}

function searchWithKeyword() {
    const keywordInput = document.getElementById('keyword-input');
    const keyword = keywordInput.value.trim();
    
    if (!keyword) {
        alert('キーワードを入力してください');
        return;
    }
    
    simulateUserMessage(`キーワード「${keyword}」で検索します`, true);
    
    setTimeout(() => {
        addMessage('bot', `Ad Library APIで「${keyword}」に関連する広告を検索中...`);
    }, 500);
    
    setTimeout(() => {
        showMockAdResults(keyword);
    }, 2000);
}

function showMockAdResults(keyword = 'lipstick') {
    // Show brief confirmation in chat
    addMessage('bot', `✅ 検索完了！「${keyword}」に関連する広告を523件見つけました。右側のパネルで分析したい広告を選択してください。`);
    
    // Generate 20 dummy ad results
    const adData = [
        { advertiser: "芳輪丁 横 triolet-トリオレ-", content: "✨クリスマスケーキ🎂ご予約スタートしました！✨", type: "画像", platform: "📘 📷" },
        { advertiser: "ユニバーサル・スタジオ・ジャパン (USJ)", content: "【12/31まで開催】「NO LIMIT ! クリスマス」", type: "動画", platform: "📘 📷" },
        { advertiser: "Fat Witch New York", content: "【2025年版・国内万国...EXPO2025...Work...", type: "カルーセル", platform: "📘 📷" },
        { advertiser: "Afina&Co.", content: "❄️冬の、クリスマス。...🤍❄️🤍❄️🤍...", type: "画像", platform: "📘 📷" },
        { advertiser: "tonybake_chocolate_saga", content: "🍫新フレーバー登場✨いつもありがとう...TonyBake...", type: "カルーセル", platform: "📘 📷" },
        { advertiser: "Starbucks Coffee Japan", content: "🎄クリスマス限定ドリンク登場！ホリデーシーズンを彩る...", type: "動画", platform: "📘 📷" },
        { advertiser: "無印良品", content: "シンプルなクリスマスギフト。心を込めて選んだアイテム...", type: "画像", platform: "📘 📷" },
        { advertiser: "ディズニーストア", content: "🏰ディズニークリスマス2024！限定グッズが続々登場...", type: "カルーセル", platform: "📘 📷" },
        { advertiser: "Amazon Japan", content: "クリスマスセール開催中！最大70%OFF 12/25まで...", type: "動画", platform: "📘 📷" },
        { advertiser: "楽天市場", content: "🎁クリスマスプレゼント特集 送料無料キャンペーン実施中...", type: "画像", platform: "📘 📷" },
        { advertiser: "コカ・コーラ", content: "🥤クリスマス限定ボトル登場！家族みんなで楽しもう...", type: "動画", platform: "📘 📷" },
        { advertiser: "ケンタッキーフライドチキン", content: "🍗クリスマスチキン予約受付中！今年も美味しいひととき...", type: "画像", platform: "📘 📷" },
        { advertiser: "イオン", content: "クリスマスケーキ＆オードブル予約開始！家族の笑顔のために...", type: "カルーセル", platform: "📘 📷" },
        { advertiser: "ヨドバシカメラ", content: "📱クリスマスプレゼントにぴったり！最新ガジェット特集...", type: "動画", platform: "📘 📷" },
        { advertiser: "ユニクロ", content: "🧥冬のあったかアイテム クリスマスギフトにも最適...", type: "画像", platform: "📘 📷" },
        { advertiser: "H&M Japan", content: "✨パーティーシーズン到来！クリスマスコーデ特集...", type: "カルーセル", platform: "📘 📷" },
        { advertiser: "Netflix Japan", content: "🎬クリスマス映画特集 家族で楽しめる作品が盛りだくさん...", type: "動画", platform: "📘 📷" },
        { advertiser: "Spotify Japan", content: "🎵クリスマスプレイリスト公開中！心温まる音楽をお届け...", type: "画像", platform: "📘 📷" },
        { advertiser: "JR東日本", content: "🚄クリスマス旅行はJRで！特別な思い出を作りませんか...", type: "カルーセル", platform: "📘 📷" },
        { advertiser: "ANA", content: "✈️クリスマス休暇の旅行予約受付中！国内外の素敵な旅を...", type: "動画", platform: "📘 📷" }
    ];
    
    let adCardsHTML = '';
    adData.forEach((ad, index) => {
        const libraryId = Math.floor(Math.random() * 900000000000000) + 100000000000000;
        adCardsHTML += `
            <div class="detailed-ad-card" onclick="selectAdCard(${index})" data-ad-index="${index}">
                <div class="ad-header">
                    <h5>広告カード ${index + 1}:</h5>
                    <div class="ad-library-id">アクティブライブラリID: ${libraryId}</div>
                    <div class="ad-date">2025/11/13に提供開始 - 広告アーカイブ</div>
                    <div class="ad-platforms">
                        プラットフォーム: ${ad.platform}
                    </div>
                </div>
                
                <div class="ad-details">
                    <div class="ad-advertiser">
                        <strong>${ad.advertiser}</strong>
                        <span class="sponsored-label">スポンサー</span>
                    </div>
                    
                    <div class="ad-content">
                        <p>${ad.content}</p>
                    </div>
                    
                    <div class="ad-media">
                        <div class="ad-image-placeholder">[${ad.type}]</div>
                        <div class="ad-link">詳細を見る</div>
                    </div>
                </div>
            </div>
        `;
    });
    
    // Show detailed results in right panel
    showRightPanel('Ad Library 検索結果', `
        <div class="selection-counter">
            <div class="selection-info">
                <div class="selected-count" id="selected-count">0 選択済み</div>
                <button class="continue-btn" id="continue-btn" onclick="proceedWithSelectedAds()" disabled>
                    分析を開始
                </button>
            </div>
        </div>
        
        <div class="search-results-header">
            <div>
                <h4>🔍 検索結果: "${keyword}"</h4>
                <div class="results-count">523件の広告が見つかりました（上位20件を表示）</div>
            </div>
            <div class="filter-options">
                <button class="filter-btn active">すべて</button>
                <button class="filter-btn">画像</button>
                <button class="filter-btn">動画</button>
                <button class="filter-btn">カルーセル</button>
            </div>
        </div>
        
        <div class="detailed-ad-cards">
            ${adCardsHTML}
        </div>
    `);
    
    setTimeout(async () => {
        await simulateUserMessage('2件の広告を選択しました');
    }, 1500);
    
    setTimeout(() => {
        addMessage('bot', '🤖 AIがトレンドを分析中...');
    }, 2500);
    
    setTimeout(() => {
        showTrendAnalysis();
    }, 4000);
}

function showTrendAnalysis() {
    // Show brief confirmation in chat
    addMessage('bot', '✅ トレンド分析完了！詳細なレポートを右側のパネルで確認できます。');
    
    // Show detailed analysis in right panel
    showRightPanel('トレンド分析レポート', `
        <div class="trend-analysis-result">
            <h3>📊 トレンド分析レポート</h3>
            
            <div class="analysis-summary">
                <h4>主要トレンド</h4>
                <div class="trend-items">
                    <div class="trend-item">
                        <span class="trend-label">ターゲット層</span>
                        <span class="trend-value">Women 25-44 (85%)</span>
                    </div>
                    <div class="trend-item">
                        <span class="trend-label">主要メッセージ</span>
                        <span class="trend-value">感情訴求型 (70%)</span>
                    </div>
                    <div class="trend-item">
                        <span class="trend-label">クリエイティブ形式</span>
                        <span class="trend-value">縦型動画 (9:16) 60%</span>
                    </div>
                </div>
            </div>
            
            <div class="trend-chart">
                <h4>📈 配信プラットフォーム分布</h4>
                <div class="chart-bars">
                    <div class="chart-bar-row">
                        <span class="bar-label">Instagram</span>
                        <div class="bar-container">
                            <div class="bar-fill" style="width: 85%"></div>
                            <span class="bar-percent">85%</span>
                        </div>
                    </div>
                    <div class="chart-bar-row">
                        <span class="bar-label">Facebook</span>
                        <div class="bar-container">
                            <div class="bar-fill" style="width: 70%"></div>
                            <span class="bar-percent">70%</span>
                        </div>
                    </div>
                    <div class="chart-bar-row">
                        <span class="bar-label">Reels</span>
                        <div class="bar-container">
                            <div class="bar-fill" style="width: 60%"></div>
                            <span class="bar-percent">60%</span>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="key-insights">
                <h4>💡 主要インサイト</h4>
                <ul>
                    <li>✓ 縦型動画（9:16）が主流で、エンゲージメント率が平均2.3倍高い</li>
                    <li>✓ 感情訴求型のメッセージが効果的（CTR +45%）</li>
                    <li>✓ Instagram Reelsでの配信が増加傾向（前月比+30%）</li>
                    <li>✓ ターゲット層はWomen 25-44が中心</li>
                </ul>
            </div>
            
            <!-- 比較分析ボタンを追加 -->
            <div class="next-step-section">
                <h4>📊 次のステップ</h4>
                <p>このトレンド分析結果をあなたの広告と比較して、具体的な改善ポイントを特定しましょう。</p>
                
                <div class="comparison-action-buttons">
                    <button class="start-comparison-btn" onclick="startComparisonFromTrendReport()">
                        <span class="btn-icon">🔍</span>
                        <span class="btn-text">比較分析を開始</span>
                    </button>
                    <button class="skip-comparison-btn" onclick="skipToImprovementsFromTrend()">
                        <span class="btn-icon">⏭️</span>
                        <span class="btn-text">改善提案へスキップ</span>
                    </button>
                </div>
                
                <div class="comparison-benefits">
                    <h5>比較分析で得られる情報：</h5>
                    <ul class="benefits-list">
                        <li>あなたの広告と業界トレンドのギャップ</li>
                        <li>優先すべき改善ポイントの特定</li>
                        <li>具体的な改善効果の予測</li>
                        <li>実装可能なアクションプラン</li>
                    </ul>
                </div>
            </div>
        </div>
    `);
    
    // Don't automatically proceed - wait for user to select ads and click continue
}

function askForComparison() {
    const content = `
        <p>このトレンド分析を、あなたのアカウントの広告と比較しますか？</p>
        <div class="action-buttons">
            <button class="action-btn" onclick="startComparison()">📊 はい、比較します</button>
            <button class="action-btn secondary" onclick="skipComparison()">⏭️ スキップ</button>
        </div>
    `;
    addMessage('bot', content, true);
}

function startComparison() {
    simulateUserMessage('はい、比較します', true);
    
    setTimeout(() => {
        addMessage('bot', 'アカウント 379122459531219 の広告を読み込み中...');
    }, 500);
    
    setTimeout(() => {
        showMockUserAds();
    }, 1500);
}

function skipComparison() {
    simulateUserMessage('スキップします', true);
    
    setTimeout(() => {
        addMessage('bot', '✅ トレンド分析が完了しました。他にご質問はございますか？');
    }, 500);
}

function showMockUserAds() {
    const content = `
        <div class="user-ads-selection">
            <h4>📚 あなたの広告ライブラリ</h4>
            <p>以下の広告が見つかりました：</p>
            
            <div class="user-ads-list">
                <div class="user-ad-item selectable-ad" onclick="selectUserAd('Campaign_Summer_2024')">
                    <div class="user-ad-info">
                        <div class="user-ad-name">Campaign_Summer_2024</div>
                        <div class="user-ad-details">横型動画 (16:9) | Women 18-65</div>
                    </div>
                    <button class="select-ad-btn">選択して比較</button>
                </div>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
}

function selectUserAd(adName) {
    simulateUserMessage(`${adName} を比較します`, true);
    
    setTimeout(() => {
        addMessage('bot', '🤖 AIが比較分析中...');
    }, 500);
    
    setTimeout(() => {
        showComparisonResult();
    }, 2000);
}

function showComparisonResult() {
    const content = `
        <div class="comparison-result">
            <h3>🔄 比較分析レポート</h3>
            
            <div class="comparison-table">
                <table>
                    <thead>
                        <tr>
                            <th>項目</th>
                            <th>トレンド</th>
                            <th>あなたの広告</th>
                            <th>評価</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>フォーマット</td>
                            <td>縦型動画 (9:16)</td>
                            <td>横型動画 (16:9)</td>
                            <td class="status-warning">⚠️ 要改善</td>
                        </tr>
                        <tr>
                            <td>ターゲット層</td>
                            <td>Women 25-44</td>
                            <td>Women 18-65</td>
                            <td class="status-warning">⚠️ 広すぎる</td>
                        </tr>
                        <tr>
                            <td>メッセージタイプ</td>
                            <td>感情訴求型</td>
                            <td>機能説明型</td>
                            <td class="status-warning">⚠️ 要改善</td>
                        </tr>
                        <tr>
                            <td>配信プラットフォーム</td>
                            <td>Instagram/Reels重視</td>
                            <td>Facebook中心</td>
                            <td class="status-warning">⚠️ 要改善</td>
                        </tr>
                    </tbody>
                </table>
            </div>
            
            <div class="comparison-chart">
                <h4>📊 パフォーマンス予測</h4>
                <div class="performance-comparison">
                    <div class="perf-item">
                        <div class="perf-label">予測CTR</div>
                        <div class="perf-bars">
                            <div class="perf-bar current">
                                <span class="bar-label">現在</span>
                                <div class="bar" style="width: 40%"></div>
                                <span class="bar-value">2.1%</span>
                            </div>
                            <div class="perf-bar potential">
                                <span class="bar-label">トレンド適用後</span>
                                <div class="bar" style="width: 85%"></div>
                                <span class="bar-value">4.5%</span>
                            </div>
                        </div>
                    </div>
                    <div class="perf-item">
                        <div class="perf-label">予測エンゲージメント率</div>
                        <div class="perf-bars">
                            <div class="perf-bar current">
                                <span class="bar-label">現在</span>
                                <div class="bar" style="width: 35%"></div>
                                <span class="bar-value">1.8%</span>
                            </div>
                            <div class="perf-bar potential">
                                <span class="bar-label">トレンド適用後</span>
                                <div class="bar" style="width: 90%"></div>
                                <span class="bar-value">4.6%</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <div class="recommendations-box">
                <h4>💡 改善推奨事項</h4>
                <ol>
                    <li><strong>フォーマットを縦型動画（9:16）に変更</strong><br>
                    予測効果: CTR +115%, エンゲージメント +156%</li>
                    
                    <li><strong>ターゲット層をWomen 25-44に絞る</strong><br>
                    予測効果: CPA -35%, ROAS +45%</li>
                    
                    <li><strong>感情訴求型のメッセージに変更</strong><br>
                    予測効果: コンバージョン率 +28%</li>
                    
                    <li><strong>Instagram ReelsとStoriesを優先配信</strong><br>
                    予測効果: リーチ +60%, エンゲージメント +80%</li>
                </ol>
            </div>
            
            <div class="confidence-score">
                <p><strong>分析信頼度:</strong> 92%</p>
                <p class="confidence-note">類似業界の${metaAPIData.adsLibrary.length}件の広告データに基づく分析</p>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
}

// ============================================
// FUNCTION 3: Meta AA Agent (3 AI Agents Working Together)
// ============================================

function startFunction3() {
    const messagesContainer = document.getElementById('main-chat-messages');
    messagesContainer.innerHTML = '';
    
    simulateUserMessage('クライアントから質問があります。広告のパフォーマンスについて分析をお願いします。');
    
    setTimeout(() => {
        addMessage('bot', 'かしこまりました。Meta AA Agentが対応します。\n\nクライアントの知りたいことを詳しく教えてください。');
    }, 800);
    
    setTimeout(() => {
        showClientQuestionInput();
    }, 1800);
}

async function showClientQuestionInput() {
    await simulateUserMessage('クライアントの質問：「資生堂のコスメキャンペーンの売上向上効果を知りたい。特に、広告接触者と非接触者で実際の購買行動にどの程度差があるか、オフライン店舗での売上への影響も含めて分析してほしい」');
    
    setTimeout(() => {
        startRequirementAnalysis();
    }, 1500);
}

// Agent 1: 要件定義抽出
function startRequirementAnalysis() {
    addMessage('bot', '🤖 **要件定義エージェント** が分析中...');
    
    setTimeout(() => {
        const content = `
            <div class="agent-analysis">
                <h4>📋 要件定義エージェント の分析結果</h4>
                <p>クライアントの要件を整理しました。以下の分析をお勧めします：</p>
                
                <div class="requirement-summary">
                    <div class="req-item">
                        <strong>分析目的:</strong> TrueLift分析による因果効果測定
                    </div>
                    <div class="req-item">
                        <strong>知りたいこと:</strong>
                        <ul>
                            <li>広告接触者 vs 非接触者の購買行動比較</li>
                            <li>オフライン店舗売上への影響度</li>
                            <li>オンライン・オフライン統合ROI</li>
                            <li>デモグラフィック別効果差</li>
                        </ul>
                    </div>
                    <div class="req-item">
                        <strong>推奨分析手法:</strong> TrueLift分析 + 1st Partyデータ統合分析
                    </div>
                </div>
                
                <p><strong>この分析方針でよろしいですか？</strong></p>
            </div>
        `;
        addMessage('bot', content, true);
    }, 2000);
    
    setTimeout(async () => {
        await simulateUserMessage('はい、その分析でお願いします');
    }, 3500);
    
    setTimeout(() => {
        startProductAnalysis();
    }, 4500);
}

// Agent 1 continued: 商品・ターゲット確認
function startProductAnalysis() {
    addMessage('bot', '🤖 **要件定義エージェント** が商品情報を確認中...');
    
    setTimeout(() => {
        const content = `
            <div class="agent-analysis">
                <h4>📋 商品・ターゲット確認</h4>
                <p>以下の商品情報とターゲット設定で分析を進めます：</p>
                
                <div class="product-info">
                    <div class="product-item">
                        <strong>ブランド:</strong> 資生堂
                    </div>
                    <div class="product-item">
                        <strong>商品カテゴリ:</strong> コスメ（ファンデーション、リップ、アイシャドウ）
                    </div>
                    <div class="product-item">
                        <strong>キャンペーン目的:</strong> 売上向上
                    </div>
                    <div class="product-item">
                        <strong>主要ターゲット:</strong> Women 20-50
                    </div>
                    <div class="product-item">
                        <strong>キャンペーン期間:</strong> 2024年9月-11月
                    </div>
                    <div class="product-item">
                        <strong>配信プラットフォーム:</strong> Meta (Facebook, Instagram, Reels)
                    </div>
                    <div class="product-item">
                        <strong>測定指標:</strong> オフライン売上、オンライン売上、購買リフト
                    </div>
                </div>
                
                <p><strong>この商品情報で正しいですか？</strong></p>
            </div>
        `;
        addMessage('bot', content, true);
    }, 2000);
    
    setTimeout(async () => {
        await simulateUserMessage('はい、正しいです');
    }, 3500);
    
    setTimeout(() => {
        startDataPreparation();
    }, 4500);
}

// Agent 2: データ準備とクエリ準備
function startDataPreparation() {
    addMessage('bot', '🤖 **データ準備エージェント** がデータソースを確認中...');
    
    setTimeout(() => {
        const content = `
            <div class="agent-analysis">
                <h4>🗄️ データ準備エージェント の推奨</h4>
                <p>正確な分析のため、以下のデータソースを推奨します：</p>
                
                <div class="data-sources">
                    <div class="data-source recommended">
                        <div class="source-header">
                            <span class="source-icon">✅</span>
                            <span class="source-name">Meta Advanced Analytics</span>
                            <span class="source-status">必須</span>
                        </div>
                        <div class="source-desc">TrueLift分析、広告接触データ、デモグラフィック情報</div>
                    </div>
                    
                    <div class="data-source recommended">
                        <div class="source-header">
                            <span class="source-icon">✅</span>
                            <span class="source-name">Tobiras (1st Party Data)</span>
                            <span class="source-status">推奨</span>
                        </div>
                        <div class="source-desc">統合購買データプラットフォーム（Yahoo!ショッピング、Rakuten等）</div>
                    </div>
                </div>
                
                <p><strong>この推奨データソースでよろしいですか？</strong></p>
            </div>
        `;
        addMessage('bot', content, true);
    }, 2500);
    
    setTimeout(async () => {
        await simulateUserMessage('はい、推奨通りでお願いします');
    }, 4000);
    
    setTimeout(() => {
        suggestAdditionalData();
    }, 5000);
}

function suggestAdditionalData() {
    addMessage('bot', 'Tobirasプラットフォーム内で、現在Yahoo!ショッピングのデータセットを使用予定です。このまま進めてよろしいですか？');
    
    setTimeout(async () => {
        await simulateUserMessage('Tobirasの中でRakutenのデータセットに切り替えてください。より詳細なオフライン購買データが取得できます。');
    }, 1500);
    
    setTimeout(() => {
        addMessage('bot', '🤖 **データ準備エージェント**: 承知しました。Tobiras内のデータセットをYahoo!ショッピングからRakutenに変更します...');
    }, 2500);
    
    setTimeout(() => {
        addMessage('bot', '✅ Tobiras > Rakutenデータセットに切り替えました。Rakutenエコシステム内のより包括的な購買行動分析が可能になります。');
    }, 4000);
    
    setTimeout(() => {
        finalizeDataPreparation();
    }, 5000);
}

function finalizeDataPreparation() {
    const content = `
        <div class="agent-analysis">
            <h4>🔧 分析準備完了</h4>
            <p>以下の設定で分析を実行します：</p>
            
            <div class="analysis-setup">
                <div class="setup-section">
                    <h5>📊 データソース</h5>
                    <ul>
                        <li>Meta Advanced Analytics (TrueLift分析)</li>
                        <li>Tobiras > Rakutenデータセット (1st Party購買データ)</li>
                    </ul>
                </div>
                
                <div class="setup-section">
                    <h5>🔍 分析クエリ</h5>
                    <ul>
                        <li>広告接触者 vs 非接触者の購買リフト測定</li>
                        <li>オフライン店舗売上への因果効果</li>
                        <li>オンライン・オフライン統合売上分析</li>
                        <li>デモグラフィック別効果差分析</li>
                    </ul>
                </div>
                
                <div class="setup-section">
                    <h5>⏱️ 予想実行時間</h5>
                    <p>約15-20分（大規模データセット処理のため）</p>
                </div>
            </div>
            
            <p><strong>分析を開始しますか？</strong></p>
        </div>
    `;
    addMessage('bot', content, true);
    
    setTimeout(async () => {
        await simulateUserMessage('はい、開始してください');
    }, 2000);
    
    setTimeout(() => {
        startAnalysisExecution();
    }, 3000);
}

function startAnalysisExecution() {
    addMessage('bot', '🚀 分析を開始します...');
    
    setTimeout(() => {
        addMessage('bot', '📊 Meta Advanced Analyticsに接続中...');
    }, 1000);
    
    setTimeout(() => {
        addMessage('bot', '🔗 Tobiras > Rakutenデータセットに接続中...');
    }, 2500);
    
    setTimeout(() => {
        addMessage('bot', '⚙️ TrueLift分析を実行中... (15分程度お待ちください)');
    }, 5500);
    
    setTimeout(() => {
        addMessage('bot', '⏳ 処理中... 60% 完了');
    }, 8000);
    
    setTimeout(() => {
        addMessage('bot', '⏳ 処理中... 90% 完了');
    }, 10000);
    
    setTimeout(() => {
        showAnalysisResults();
    }, 12000);
}

// Agent 3: レポート作成
function showAppliedSummary() {
    if (appliedRecommendations.length === 0) {
        addMessage('bot', '❌ 適用された推奨事項がありません。');
        return;
    }
    
    addMessage('bot', '📋 適用した内容を確認します：');
    
    setTimeout(() => {
        const totalPoints = appliedRecommendations.reduce((sum, rec) => sum + rec.recommendation_content.opportunity_score_lift, 0);
        
        const content = `
            <div class="applied-summary">
                <h4>✅ 適用した推奨事項</h4>
                <div class="applied-list">
                    ${appliedRecommendations.map(rec => `
                        <div class="applied-item">
                            <div class="applied-title">${recommendationTypeLabels[rec.type]}</div>
                            <div class="applied-points">+${rec.recommendation_content.opportunity_score_lift}点</div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="applied-total">
                    <div class="total-label">合計スコア向上</div>
                    <div class="total-points">+${totalPoints}点</div>
                </div>
                
                ${rejectedRecommendations.length > 0 ? `
                    <div class="rejected-section">
                        <h5>❌ 却下した推奨事項</h5>
                        <div class="rejected-list">
                            ${rejectedRecommendations.map(rec => `
                                <div class="rejected-item">
                                    <span>${recommendationTypeLabels[rec.type]}</span>
                                    <span class="rejected-points">+${rec.recommendation_content.opportunity_score_lift}点</span>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;
        
        addMessage('bot', content, true);
        
        setTimeout(() => {
            showPredictedEffects(totalPoints);
        }, 2000);
    }, 1000);
}

function showPredictedEffects(totalPoints) {
    addMessage('bot', '📊 予測される効果を計算中...');
    
    setTimeout(() => {
        const historyData = getHistoricalData(selectedAccountId);
        const currentScore = historyData.length > 0 ? historyData[historyData.length - 1].score : 59;
        const newScore = currentScore + totalPoints;
        
        // Calculate predicted performance improvements based on applied recommendations
        const basePerformance = {
            ctr: 2.1,
            cpa: 850,
            roas: 3.2,
            reach: 45000
        };
        
        const improvementFactor = totalPoints / 100; // Each 10 points = 10% improvement
        const predictedPerformance = {
            ctr: (basePerformance.ctr * (1 + improvementFactor * 0.8)).toFixed(2),
            cpa: Math.round(basePerformance.cpa * (1 - improvementFactor * 0.6)),
            roas: (basePerformance.roas * (1 + improvementFactor * 1.2)).toFixed(1),
            reach: Math.round(basePerformance.reach * (1 + improvementFactor * 0.4))
        };
        
        const content = `
            <div class="predicted-effects">
                <h4>🎯 予測される効果</h4>
                
                <div class="score-prediction">
                    <div class="score-change">
                        <div class="score-before">
                            <span class="score-label">現在のスコア</span>
                            <span class="score-value">${currentScore}点</span>
                        </div>
                        <div class="score-arrow">→</div>
                        <div class="score-after">
                            <span class="score-label">予測スコア</span>
                            <span class="score-value highlight">${newScore}点</span>
                        </div>
                        <div class="score-improvement">
                            <span class="improvement-label">改善</span>
                            <span class="improvement-value">+${totalPoints}点</span>
                        </div>
                    </div>
                </div>
                
                <div class="performance-predictions">
                    <h5>📈 パフォーマンス予測</h5>
                    <div class="prediction-grid">
                        <div class="prediction-item">
                            <div class="prediction-metric">CTR</div>
                            <div class="prediction-change">
                                <span class="before">${basePerformance.ctr}%</span>
                                <span class="arrow">→</span>
                                <span class="after">${predictedPerformance.ctr}%</span>
                            </div>
                            <div class="prediction-improvement">+${((predictedPerformance.ctr - basePerformance.ctr) / basePerformance.ctr * 100).toFixed(1)}%</div>
                        </div>
                        
                        <div class="prediction-item">
                            <div class="prediction-metric">CPA</div>
                            <div class="prediction-change">
                                <span class="before">¥${basePerformance.cpa}</span>
                                <span class="arrow">→</span>
                                <span class="after">¥${predictedPerformance.cpa}</span>
                            </div>
                            <div class="prediction-improvement">-${((basePerformance.cpa - predictedPerformance.cpa) / basePerformance.cpa * 100).toFixed(1)}%</div>
                        </div>
                        
                        <div class="prediction-item">
                            <div class="prediction-metric">ROAS</div>
                            <div class="prediction-change">
                                <span class="before">${basePerformance.roas}x</span>
                                <span class="arrow">→</span>
                                <span class="after">${predictedPerformance.roas}x</span>
                            </div>
                            <div class="prediction-improvement">+${((predictedPerformance.roas - basePerformance.roas) / basePerformance.roas * 100).toFixed(1)}%</div>
                        </div>
                        
                        <div class="prediction-item">
                            <div class="prediction-metric">リーチ</div>
                            <div class="prediction-change">
                                <span class="before">${basePerformance.reach.toLocaleString()}</span>
                                <span class="arrow">→</span>
                                <span class="after">${predictedPerformance.reach.toLocaleString()}</span>
                            </div>
                            <div class="prediction-improvement">+${((predictedPerformance.reach - basePerformance.reach) / basePerformance.reach * 100).toFixed(1)}%</div>
                        </div>
                    </div>
                </div>
                
                <div class="impact-summary">
                    <h5>💡 期待される効果まとめ</h5>
                    <ul>
                        <li>最適化スコアが${currentScore}点から${newScore}点に向上（+${totalPoints}点）</li>
                        <li>CTRが約${((predictedPerformance.ctr - basePerformance.ctr) / basePerformance.ctr * 100).toFixed(1)}%向上し、より多くのユーザーにリーチ</li>
                        <li>CPAが約${((basePerformance.cpa - predictedPerformance.cpa) / basePerformance.cpa * 100).toFixed(1)}%削減され、効率的な獲得が可能</li>
                        <li>ROASが${basePerformance.roas}xから${predictedPerformance.roas}xに向上し、投資収益率が改善</li>
                    </ul>
                </div>
                
                <div class="confidence-note">
                    <p><strong>予測精度:</strong> 過去の類似キャンペーンデータに基づく予測（信頼度: 85%）</p>
                </div>
            </div>
        `;
        
        addMessage('bot', content, true);
        
        setTimeout(() => {
            addMessage('bot', '✅ 最適化スコア分析が完了しました。\n\n他にご質問はございますか？');
        }, 2000);
    }, 1500);
}

function showAnalysisResults() {
    addMessage('bot', '✅ 分析が完了しました！');
    
    setTimeout(() => {
        addMessage('bot', '🤖 **レポート作成エージェント** が結果をまとめています...');
    }, 1000);
    
    setTimeout(() => {
        const content = `
            <div class="analysis-report">
                <h3>📊 資生堂コスメキャンペーン TrueLift分析レポート</h3>
                
                <div class="report-metadata">
                    <div class="metadata-item">
                        <span class="metadata-label">分析期間:</span>
                        <span class="metadata-value">2024年9月1日 - 11月30日 (3ヶ月)</span>
                    </div>
                    <div class="metadata-item">
                        <span class="metadata-label">データソース:</span>
                        <span class="metadata-value">Meta Advanced Analytics × Tobiras (Rakutenデータセット)</span>
                    </div>
                    <div class="metadata-item">
                        <span class="metadata-label">分析手法:</span>
                        <span class="metadata-value">TrueLift因果推論分析</span>
                    </div>
                </div>
                
                <div class="executive-summary">
                    <h4>🎯 エグゼクティブサマリー</h4>
                    <div class="summary-highlights">
                        <div class="highlight-item success">
                            <span class="highlight-value">+21.4%</span>
                            <span class="highlight-label">総売上リフト</span>
                        </div>
                        <div class="highlight-item success">
                            <span class="highlight-value">+26.8%</span>
                            <span class="highlight-label">オフライン売上リフト</span>
                        </div>
                        <div class="highlight-item success">
                            <span class="highlight-value">4.7x</span>
                            <span class="highlight-label">投資収益率 (ROAS)</span>
                        </div>
                        <div class="highlight-item success">
                            <span class="highlight-value">¥2.1億</span>
                            <span class="highlight-label">増分売上</span>
                        </div>
                    </div>
                    <div class="summary-text">
                        <p><strong>結論:</strong> 資生堂コスメキャンペーンは統計的に有意な売上向上効果を実現。特にオフライン店舗での購買促進に強い効果を発揮し、デジタル広告がオムニチャネル戦略において重要な役割を果たしていることが実証されました。</p>
                    </div>
                </div>
                
                <div class="detailed-findings">
                    <h4>📈 詳細分析結果</h4>
                    
                    <div class="finding-section">
                        <h5>1. セグメント別TrueLift効果分析</h5>
                        <div class="segment-analysis">
                            <div class="segment-table">
                                <table class="lift-table">
                                    <thead>
                                        <tr>
                                            <th>セグメント</th>
                                            <th>接触群購買率</th>
                                            <th>対照群購買率</th>
                                            <th>リフト効果</th>
                                            <th>統計的有意性</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr class="segment-row highlight">
                                            <td>Women 30-39</td>
                                            <td>12.8%</td>
                                            <td>9.9%</td>
                                            <td class="lift-positive">+29.3%</td>
                                            <td class="significance-high">p < 0.001</td>
                                        </tr>
                                        <tr class="segment-row">
                                            <td>Women 20-29</td>
                                            <td>8.4%</td>
                                            <td>7.1%</td>
                                            <td class="lift-positive">+18.3%</td>
                                            <td class="significance-high">p < 0.01</td>
                                        </tr>
                                        <tr class="segment-row">
                                            <td>Women 40-49</td>
                                            <td>11.2%</td>
                                            <td>9.1%</td>
                                            <td class="lift-positive">+23.1%</td>
                                            <td class="significance-high">p < 0.001</td>
                                        </tr>
                                        <tr class="segment-row">
                                            <td>Women 50+</td>
                                            <td>6.8%</td>
                                            <td>6.2%</td>
                                            <td class="lift-positive">+9.7%</td>
                                            <td class="significance-medium">p < 0.05</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <div class="key-insight">
                                <h6>💡 主要インサイト</h6>
                                <p>Women 30-39セグメントが最も高いリフト効果（+29.3%）を示し、このセグメントへの予算配分最適化により、全体ROASのさらなる向上が期待できます。</p>
                            </div>
                        </div>
                    </div>
                    
                    <div class="finding-section">
                        <h5>2. 購買行動詳細分析</h5>
                        <div class="behavior-analysis">
                            <div class="behavior-metrics">
                                <div class="metric-card">
                                    <div class="metric-header">
                                        <span class="metric-icon">🛒</span>
                                        <span class="metric-title">購買転換率</span>
                                    </div>
                                    <div class="metric-comparison">
                                        <div class="metric-bar">
                                            <span class="bar-label">接触群</span>
                                            <div class="bar-visual" style="width: 100%">10.2%</div>
                                        </div>
                                        <div class="metric-bar">
                                            <span class="bar-label">対照群</span>
                                            <div class="bar-visual" style="width: 75%">7.8%</div>
                                        </div>
                                    </div>
                                    <div class="metric-lift">リフト: +30.8%</div>
                                </div>
                                
                                <div class="metric-card">
                                    <div class="metric-header">
                                        <span class="metric-icon">💰</span>
                                        <span class="metric-title">平均購入単価</span>
                                    </div>
                                    <div class="metric-comparison">
                                        <div class="metric-bar">
                                            <span class="bar-label">接触群</span>
                                            <div class="bar-visual" style="width: 100%">¥5,680</div>
                                        </div>
                                        <div class="metric-bar">
                                            <span class="bar-label">対照群</span>
                                            <div class="bar-visual" style="width: 82%">¥4,650</div>
                                        </div>
                                    </div>
                                    <div class="metric-lift">リフト: +22.2%</div>
                                </div>
                                
                                <div class="metric-card">
                                    <div class="metric-header">
                                        <span class="metric-icon">🔄</span>
                                        <span class="metric-title">リピート購入率</span>
                                    </div>
                                    <div class="metric-comparison">
                                        <div class="metric-bar">
                                            <span class="bar-label">接触群</span>
                                            <div class="bar-visual" style="width: 100%">34.5%</div>
                                        </div>
                                        <div class="metric-bar">
                                            <span class="bar-label">対照群</span>
                                            <div class="bar-visual" style="width: 71%">24.6%</div>
                                        </div>
                                    </div>
                                    <div class="metric-lift">リフト: +40.2%</div>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div class="finding-section">
                        <h5>3. オンライン・オフライン統合効果</h5>
                        <div class="attribution-analysis">
                            <h6>3. アトリビューション分析</h6>
                            <div class="attribution-flow">
                                <div class="flow-step">
                                    <div class="step-number">1</div>
                                    <div class="step-content">
                                        <div class="step-title">広告接触</div>
                                        <div class="step-detail">Meta広告（Facebook/Instagram）</div>
                                        <div class="step-metric">リーチ: 2.4M人</div>
                                    </div>
                                </div>
                                <div class="flow-arrow">→</div>
                                <div class="flow-step">
                                    <div class="step-number">2</div>
                                    <div class="step-content">
                                        <div class="step-title">購買検討</div>
                                        <div class="step-detail">ブランド検索・店舗検索</div>
                                        <div class="step-metric">検討期間: 平均3.2日</div>
                                    </div>
                                </div>
                                <div class="flow-arrow">→</div>
                                <div class="flow-step">
                                    <div class="step-number">3</div>
                                    <div class="step-content">
                                        <div class="step-title">購買実行</div>
                                        <div class="step-detail">オフライン店舗 (81%)<br>オンライン (19%)</div>
                                        <div class="step-metric">転換率: 10.2%</div>
                                    </div>
                                </div>
                            </div>
                            
                            <div class="attribution-insight">
                                <h6>💡 アトリビューション インサイト</h6>
                                <div class="insight-grid">
                                    <div class="insight-item">
                                        <span class="insight-stat">81%</span>
                                        <span class="insight-desc">の購買がオフライン店舗で発生</span>
                                    </div>
                                    <div class="insight-item">
                                        <span class="insight-stat">3.2日</span>
                                        <span class="insight-desc">広告接触から購買までの平均期間</span>
                                    </div>
                                    <div class="insight-item">
                                        <span class="insight-stat">67%</span>
                                        <span class="insight-desc">がブランド名で検索後に購買</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div class="recommendations">
                    <h4>💡 アクションプラン</h4>
                    <ol>
                        <li><strong>Women 30-39セグメントへの予算集中</strong><br>
                        最も効果の高いセグメント（+28.4%リフト）に予算の50%を配分し、ROI最大化を図る</li>
                        
                        <li><strong>オフライン店舗連携の強化</strong><br>
                        デジタル広告 → オフライン購入の流れ（78%）を活用し、店舗誘導施策を拡大</li>
                        
                        <li><strong>1st Partyデータ活用の拡大</strong><br>
                        Rakutenデータを活用したより精密なターゲティングとパーソナライゼーション</li>
                        
                        <li><strong>オムニチャネル戦略の最適化</strong><br>
                        オンライン・オフライン統合での顧客体験向上により、さらなる売上向上を目指す</li>
                    </ol>
                </div>
                
                <div class="statistical-validation">
                    <h4>📊 統計的検証</h4>
                    <div class="validation-grid">
                        <div class="validation-item">
                            <span class="validation-label">統計的有意性</span>
                            <span class="validation-value">p < 0.001</span>
                            <span class="validation-desc">99.9%信頼区間</span>
                        </div>
                        <div class="validation-item">
                            <span class="validation-label">効果量 (Cohen's d)</span>
                            <span class="validation-value">0.42</span>
                            <span class="validation-desc">中程度の効果</span>
                        </div>
                        <div class="validation-item">
                            <span class="validation-label">サンプルサイズ</span>
                            <span class="validation-value">319K人</span>
                            <span class="validation-desc">接触群156K / 対照群163K</span>
                        </div>
                        <div class="validation-item">
                            <span class="validation-label">分析期間</span>
                            <span class="validation-value">3ヶ月</span>
                            <span class="validation-desc">2024年9月-11月</span>
                        </div>
                    </div>
                    <div class="methodology-note">
                        <h6>🔬 分析手法</h6>
                        <p><strong>TrueLift因果推論:</strong> Tobiras統合プラットフォーム内のRakutenデータセット × Meta広告接触データを用いた準実験デザイン。傾向スコアマッチングにより、広告接触群と対照群の背景要因を統制し、純粋な広告効果を測定。</p>
                    </div>
                </div>
            </div>
        `;
        addMessage('bot', content, true);
    }, 2500);
    
    setTimeout(() => {
        addMessage('bot', '📋 以上が分析レポートです。クライアントへの報告資料として、PDFでエクスポートすることも可能です。\n\n他にご質問はございますか？');
    }, 4000);
}

// 比較分析開始関数（function1.js用）
function startComparisonFromTrendReport() {
    // 右パネルのボタンから比較を開始
    simulateUserMessage('比較分析を開始します', true);
    
    setTimeout(() => {
        addMessage('bot', '🔍 比較分析を開始します。まず、あなたのアカウントの広告データを取得します...');
        
        setTimeout(() => {
            addMessage('bot', 'アカウント 379122459531219 の広告を読み込み中...');
            
            setTimeout(() => {
                // ユーザー広告選択画面を表示
                showUserAdsSelectionFromFunction1();
            }, 2000);
        }, 1000);
    }, 500);
}

function skipToImprovementsFromTrend() {
    // 右パネルから改善提案へスキップ
    simulateUserMessage('比較をスキップして改善提案へ進みます', true);
    
    setTimeout(() => {
        addMessage('bot', '⏭️ 比較をスキップして、トレンド分析結果に基づく改善提案を作成します。');
        
        setTimeout(() => {
            addMessage('bot', '🤖 AIが改善提案を生成中...');
            
            setTimeout(() => {
                showImprovementSuggestions();
            }, 2000);
        }, 1000);
    }, 500);
}

function showUserAdsSelectionFromFunction1() {
    const content = `
        <div class="user-ads-selection">
            <h4>比較対象の広告を選択してください</h4>
            <p class="selection-hint">トレンド分析結果と比較したい、あなたのアカウントの広告を選択してください</p>
            
            <div class="user-ad-list">
                <div class="user-ad-item detailed" onclick="selectUserAdFromFunction1('Campaign_Summer_2024')">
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
                
                <div class="user-ad-item detailed" onclick="selectUserAdFromFunction1('Autumn_Collection')">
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
                
                <div class="user-ad-item detailed" onclick="selectUserAdFromFunction1('Holiday_Special')">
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
                    <span id="selected-ad-name-f1">広告を選択してください</span>
                </div>
                <button class="select-compare-btn" onclick="confirmUserAdSelectionFromFunction1()" disabled>
                    選択して比較開始
                </button>
            </div>
        </div>
    `;
    addMessage('bot', content, true);
}

let selectedUserAdF1 = null;

function selectUserAdFromFunction1(adName) {
    selectedUserAdF1 = adName;
    
    // Update UI
    const adItems = document.querySelectorAll('.user-ad-item');
    adItems.forEach(item => item.classList.remove('selected'));
    event.target.closest('.user-ad-item').classList.add('selected');
    
    // Update selection info
    const selectedInfo = document.getElementById('selected-ad-name-f1');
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
}

function confirmUserAdSelectionFromFunction1() {
    if (!selectedUserAdF1) return;
    
    // Button click triggers user ad selection
    simulateUserMessage(`${selectedUserAdF1} を比較します`, true);
    
    setTimeout(() => {
        addMessage('bot', '🤖 AIが比較分析中...');
        
        setTimeout(() => {
            showComparisonResultFromFunction1();
        }, 3000);
    }, 500);
}

function showComparisonResultFromFunction1() {
    addMessage('bot', '📊 比較分析が完了しました！右側のパネルで詳細な比較レポートを確認できます。');
    
    // 比較レポートを右パネルに表示
    const reportContent = `
        <div class="comparison-report">
            <h4>📊 比較分析レポート</h4>
            <p class="report-subtitle">${selectedUserAdF1} vs トレンド平均</p>
            
            <div class="comparison-summary">
                <div class="comparison-section">
                    <h5>あなたの広告: ${selectedUserAdF1}</h5>
                    <div class="metrics-grid">
                        <div class="metric">エンゲージメント率: 2.8%</div>
                        <div class="metric">クリック率: 1.2%</div>
                        <div class="metric">コンバージョン率: 3.1%</div>
                    </div>
                </div>
                
                <div class="comparison-section">
                    <h5>トレンド平均</h5>
                    <div class="metrics-grid">
                        <div class="metric">エンゲージメント率: 4.2%</div>
                        <div class="metric">クリック率: 2.1%</div>
                        <div class="metric">コンバージョン率: 4.8%</div>
                    </div>
                </div>
            </div>
            
            <div class="improvement-opportunities">
                <h5>🎯 改善機会</h5>
                <ul>
                    <li>縦型フォーマットへの変更で +35% エンゲージメント向上</li>
                    <li>ライフスタイル要素追加で +28% クリック率向上</li>
                    <li>ユーザー証言追加で +22% コンバージョン率向上</li>
                </ul>
            </div>
            
            <div class="next-actions">
                <h5>📋 推奨アクション</h5>
                <button class="action-btn primary" onclick="generateDetailedPlanFromF1()">詳細改善プランを作成</button>
                <button class="action-btn secondary" onclick="exportComparisonReportFromF1()">比較レポートをエクスポート</button>
            </div>
        </div>
    `;
    
    showRightPanel('比較分析レポート', reportContent);
    
    setTimeout(() => {
        addMessage('bot', 'この分析結果を基に、具体的な改善提案を作成しますか？');
        
        setTimeout(() => {
            const content = `
                <div class="improvement-options">
                    <button class="improvement-btn" onclick="generateDetailedPlanFromF1()">はい、改善提案を作成してください</button>
                    <button class="improvement-btn secondary" onclick="exportComparisonReportFromF1()">レポートをエクスポートします</button>
                </div>
            `;
            addMessage('bot', content, true);
        }, 1000);
    }, 2000);
}

function generateDetailedPlanFromF1() {
    simulateUserMessage('はい、改善提案を作成してください', true);
    
    setTimeout(() => {
        addMessage('bot', '🤖 AIが改善提案を生成中...');
        
        setTimeout(() => {
            showImprovementSuggestions();
        }, 3000);
    }, 500);
}

function exportComparisonReportFromF1() {
    simulateUserMessage('レポートをエクスポートします', true);
    
    setTimeout(() => {
        addMessage('bot', '📄 比較分析レポートをPDF形式でエクスポートしました。\n\n含まれる内容：\n• メトリクス比較チャート\n• 主要インサイト\n• 改善機会の詳細\n• 推奨アクションプラン\n\nクライアント向けプレゼンテーション資料としてご活用ください。');
    }, 500);
}

function showImprovementSuggestions() {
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
        }, 1000);
    }, 1000);
}