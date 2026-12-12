# 补发三箱都签收了，月结为什么还是少 60 元？

配送说补齐了，财务说账还对不上。先把原单、补发签收和结算分开核。同样是 ¥940，账单上写了什么，决定下一步找哪张单。

## 模拟一单，先看审查结果

原单 **50 箱 × ¥20 = ¥1,000**，首次签收 **47 箱**，补发 **3 箱**已签收且能匹配原单。假设这 50 箱都符合约定计费条件，月结净额是 **¥940**。

| 对账单怎么写 | 本次能确认什么 | 下一步找什么 |
|---|---|---|
| 只按 47 箱计 ￥940 | 补发没入账，或跨月入账，尚需核实 | 原单对应的补发入账行与月结截止时间 |
| 按 50 箱计 ¥1,000，另有 ¥60 服务扣款 | 货款已按 50 箱入账，另扣 ¥60；扣款依据待核 | 合同条款、扣款单与对应原单 |
| 只有净额 ¥940，没有明细 | 差额 ¥60，原因不明；不能直接认定被扣款 | 能匹配原订单的月结明细 |

如果抽掉补发签收单，只能确认首签 47 箱，剩下 3 箱待核。即使 47 × ¥20 正好等于账单，也不能就此结案。配送主管先把凭证挂回原单，财务在对账截止前核对对应那一行。额外运费和临时冻结另外列，不并入这个差额。

这是虚构数据与审核样例，非客户案例，也不是从线上商品导出的报告。实际技能输出离线 HTML。它整理证据和下一步，不保证追回货款。

## 获取工具｜Get the tool

[Produce Delivery Shortfall Audit｜Capafy](https://capafy.ai/agent/produce-delivery-shortfall-audit/8095365513/open) · US$19 Download（购买前以商品页为准）。需要支持 Python 的 Agent 客户端；请先用脱敏资料试一条，勿在公开评论区贴真实订单。

国内购买：[配送短装对账官｜SkillPay ¥39.90 买断](https://skillpay.alipay.com/shelf/product?productId=P0806000215881098&merchantId=2088702833354762)。中英文入口是不同平台商品；价格及权益以各自商品页为准。

付款前先确认：买断的是自助技能包，不含人工代对账。要生成报告，需要能运行 Python 3.9+ 的 Agent 客户端；手机能完成付款，不代表能在手机上直接运行。先用上面的模拟单判断是否符合你的工作，再决定要不要买。

**English summary:** Audit one delivery line. If 47 boxes arrived and a signed replacement adds 3, a ¥940 statement still does not explain the ¥60 gap against 50 billable boxes at ¥20. The downloadable tool produces an offline HTML audit; the scenario above is a fictional illustration.

[返回 LeanEdge 技能目录](../../README.md)
