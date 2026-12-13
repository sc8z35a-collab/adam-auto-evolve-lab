# EVOLUTION LOG - 自律進化記録

## コンセプト
ADAM TOOLBOX: ブラウザで動く便利ツール集。
シンプルに始めて、30分ごとに1機能ずつ育てる。
派手にしすぎず、毎回ちゃんと動くことを優先する。

## v0.1 ゲーム版 - 2026-12-13 21:56 JST
- 初版は NEON DRIFT EVOLVE という避けゲーだった
- テスト: node test.js ALL PASSED
- 2026-12-13 22:48 TOYOの指示でゲームからツール系にピボット

## v0.2 - 2026-12-13 22:52 JST
- TODOリスト追加 (localStorage に保存、チェック・削除・残り件数表示)
- 純粋関数 addTodo / toggleTodo / removeTodo / countRemaining を追加しテストで検証
- テスト: node --check app.js + node test.js ALL PASSED (31件)
- 次: 単位変換追加予定

## v0.1 ツール版 - 2026-12-13 22:48 JST
- ピボット。文字数カウンター、変換、ポモドーロタイマー
- game.js を削除し、app.js に置き換え
- テスト: node test.js ALL PASSED (予定)
- 次: TODOリスト追加予定

## 進化ルール
1. EVOLUTION.md を読む
2. 未実施の小さい改良を1つ選ぶ
3. 実装する
4. node test.js + node --check app.js を通す
5. 通ったら EVOLUTION.md に記録してコミット & プッシュ
6. 通らなければ直す。直らなければ戻す

## 承認について
- GitHubの push_files は fresh_consent_only で、preapprove は not_preapprovable と返された (2026-12-13 22:48確認)
- 承認なしで回すには、TOYOが設定で GitHub の書き込み権限を Allow にする必要がある
- それまでは push のたびに承認が出る
