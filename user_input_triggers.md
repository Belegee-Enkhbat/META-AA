# User Input Triggers for AI Responses

## Function 1 - Media Operation Support

### Flow:
1. **User Input:** "最適化スコアを確認したいです"
   - **AI Response:** Call `respondToOptimizationRequest()`
   - **AI Says:** "かしこまりました。広告アカウントIDを選択してください。" + shows account selector

2. **User Input:** "アカウント 379122459531219 を選択しました"
   - **AI Response:** Call `respondToAccountSelection()`
   - **AI Says:** "データを取得中..." + shows optimization score + recommendations

3. **User Input:** "詳細を表示"
   - **AI Response:** Call `respondToDetailedView()`
   - **AI Says:** Shows detailed breakdown with individual item actions

4. **User Input:** "適用" OR "却下"
   - **AI Response:** Call `respondToApplyRecommendation()` or `respondToRejectRecommendation()`
   - **AI Says:** Confirmation message with results

## Function 2 - Variation Proposal

### Flow:
1. **User Input:** "広告のトレンド分析をしたいです"
   - **AI Response:** Call `respondToTrendAnalysisRequest()`
   - **AI Says:** "かしこまりました。Ad Creative Library APIを使用してトレンド分析を行います。"

2. **User Input:** "キーワード「lipstick」で検索します"
   - **AI Response:** Call `respondToSearchKeyword()`
   - **AI Says:** "Ad Library APIで「lipstick」に関連する広告を検索中..." + shows search results

3. **User Input:** "広告カード X、Y を選択しました"
   - **AI Response:** Call `respondToAdSelection()`
   - **AI Says:** "✅ X件の広告を選択いただきました。"

4. **User Input:** "トレンド分析を開始します"
   - **AI Response:** Call `respondToStartAnalysis()`
   - **AI Says:** Analysis progress + results + comparison question

5. **User Input:** "はい、比較します" OR "スキップします"
   - **AI Response:** Call `respondToComparisonChoice()` or skip function
   - **AI Says:** Loads user ads for comparison OR completes analysis

## Function 3 - Meta AA Agent

### Flow:
1. **User Input:** "クライアントから質問があります。広告のパフォーマンスについて分析をお願いします。"
   - **AI Response:** Call `respondToClientQuestion()`
   - **AI Says:** "かしこまりました。Meta AA Agentが対応します。クライアントの知りたいことを詳しく教えてください。"

2. **User Input:** "Shiseidoのキャンペーンで、デジタル広告がオフライン売上にどの程度貢献しているか知りたいとのことです。TrueLift分析をお願いします。"
   - **AI Response:** Call `respondToShiseidoQuestion()`
   - **AI Says:** Requirements analysis + shows analysis approach

3. **User Input:** "はい、その分析でお願いします"
   - **AI Response:** Call `respondToAnalysisConfirmation()`
   - **AI Says:** Product information check + shows product details

4. **User Input:** "はい、正しいです"
   - **AI Response:** Call `respondToProductConfirmation()`
   - **AI Says:** Data source recommendations

5. **User Input:** "はい、推奨通りでお願いします"
   - **AI Response:** Call `respondToDataSourceConfirmation()`
   - **AI Says:** Tobiras platform confirmation

6. **User Input:** "Tobirasの中でRakutenのデータセットに切り替えてください。" OR "Yahoo!ショッピングで進めます"
   - **AI Response:** Call `respondToDatasetSwitch()` or `respondToYahooChoice()`
   - **AI Says:** Dataset switch confirmation + analysis setup

7. **User Input:** "はい、開始してください"
   - **AI Response:** Call `respondToAnalysisStart()`
   - **AI Says:** Analysis execution + progress + final report

## Usage Instructions:

1. Start the function (e.g., `startMediaOperationSupport()`)
2. Manually input the user text in the chat
3. Call the corresponding AI response function based on the user input
4. Continue the flow based on the user's next input

## Example Usage:
```javascript
// Start Function 1
startMediaOperationSupport();

// User types: "最適化スコアを確認したいです"
// Then call:
respondToOptimizationRequest();

// User types: "アカウント 379122459531219 を選択しました"  
// Then call:
respondToAccountSelection();
```