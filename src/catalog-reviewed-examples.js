// Manually reviewed business examples; exact headwords and persistent card IDs remain unchanged.
const examples={
  "risk heatmap": ["The risk heatmap places high-impact cyber incidents in the red zone.","The committee challenged the likelihood ratings shown on the risk heatmap.","A risk heatmap can conceal differences between exposures with identical scores."],
  "risk assessment report": ["The risk assessment report identifies gaps in warehouse fire protection.","The board requested a risk assessment report before approving the acquisition.","The risk assessment report distinguishes inherent exposure from residual exposure."],
  "control self-assessment": ["Store managers completed a control self-assessment of refund approvals.","Internal audit compared the control self-assessment with independent test results.","A control self-assessment should disclose known weaknesses rather than merely confirm compliance."],
  "compliance checklist": ["The compliance checklist includes mandatory allergen declarations.","The buyer used a compliance checklist to verify supplier documentation.","Legal revised the compliance checklist after the labelling rules changed."],
  "delegation matrix": ["The delegation matrix sets approval limits for capital expenditure.","The auditor found that the delegation matrix did not cover temporary managers.","Finance consulted the delegation matrix before authorising the payment."],
  "conflict disclosure": ["The buyer submitted a conflict disclosure about a relative employed by a supplier.","The ethics officer reviewed the conflict disclosure before assigning the tender committee.","An incomplete conflict disclosure may prevent management from identifying a biased decision."],
  "incident register": ["The security officer entered the data breach in the incident register.","The incident register revealed recurring failures at the same distribution centre.","Each entry in the incident register includes an owner and a follow-up date."],
  "risk treatment plan": ["The risk treatment plan assigns responsibility for installing backup power.","Management revised the risk treatment plan when insurance became unavailable.","The committee accepted the remaining exposure after reviewing the risk treatment plan."],
  "compliance calendar": ["The compliance calendar alerts legal staff to upcoming licence renewals.","The team added the annual privacy reporting deadline to the compliance calendar.","A missed filing exposed a gap in the compliance calendar."],
  "business continuity plan": ["The business continuity plan identifies alternative sites for critical operations.","A flood exercise revealed outdated contact details in the business continuity plan.","The company activated its business continuity plan after the warehouse became inaccessible."],
  "strategic risk": ["Entering an unfamiliar market without local expertise increases strategic risk.","The board considered strategic risk before approving the acquisition.","A shift in consumer preferences can turn a profitable business model into a strategic risk."],
  "financial risk": ["The treasury team hedges foreign currency exposure to manage financial risk.","High fixed costs amplify financial risk when revenue falls.","The finance director quantified financial risk under three demand scenarios."],
  "credit risk": ["The lender reassesses credit risk when a borrower misses a payment.","Trade credit insurance can limit credit risk on wholesale receivables.","The bank prices credit risk into the interest rate offered to borrowers."],
  "liquidity risk": ["A sudden withdrawal of deposits can increase liquidity risk.","Treasury maintains a cash buffer to manage liquidity risk.","The stress test measures liquidity risk during a prolonged funding shortage."],
  "market risk": ["Rising interest rates increase market risk in the bond portfolio.","The dealer uses position limits to control market risk.","Daily valuation captures market risk arising from exchange rate movements."],
  "reputational risk": ["Misleading advertising exposes the retailer to reputational risk.","Prompt disclosure of a product recall may reduce reputational risk.","The communications team assessed reputational risk before responding to the allegations."],
  "cyber risk": ["Unpatched servers increase cyber risk across the network.","The security team evaluates cyber risk before connecting a new supplier.","An incident response exercise helps management understand cyber risk."],
  "concentration risk": ["Reliance on a single supplier creates concentration risk.","The bank limits concentration risk by diversifying its loan portfolio.","The committee reviewed concentration risk across geographic regions."],
  "regulatory risk": ["New consumer protection rules may increase regulatory risk for lenders.","Legal counsel assessed regulatory risk before the product launch.","The compliance team tracks proposed legislation to anticipate regulatory risk."],
  "audit charter": [
    "The board approved the audit charter at its quarterly meeting.",
    "Does the audit charter guarantee unrestricted access to records?",
    "An outdated audit charter can undermine the independence of the audit function."
  ],
  "audit universe": [
    "The audit universe includes stores, warehouses and corporate functions.",
    "The team added the newly acquired subsidiary to the audit universe.",
    "A complete audit universe helps identify gaps in assurance coverage."
  ],
  "annual audit plan": [
    "The annual audit plan allocates additional time to high-risk stores.",
    "The audit committee approved the annual audit plan after reviewing the risk assessment.",
    "An unexpected fraud investigation may require changes to the annual audit plan."
  ],
  "engagement scope": [
    "The engagement scope excludes the payroll system.",
    "We agreed on the engagement scope with the process owner before fieldwork.",
    "The auditor documented a limitation in the engagement scope."
  ],
  "operational risk": [
    "Poor inventory controls increase operational risk across the store network.",
    "The risk team assesses operational risk before launching a new service.",
    "A prolonged payment outage is an example of operational risk."
  ],
  "category performance": [
    "We compare category performance across regions before allocating shelf space.",
    "The decline in category performance was driven by lower sales volumes.",
    "Seasonal promotions can distort category performance if the comparison period is too short."
  ],
  "job description": [
    "The job description specifies who approves refunds.",
    "A clear job description helps candidates understand the role.",
    "HR revised the job description after the department was reorganised."
  ],
  "operating profit": [
    "Operating profit rose despite higher energy costs.",
    "The finance team reconciled operating profit with the management accounts.",
    "A rise in revenue does not necessarily lead to higher operating profit."
  ],
  "commercial invoice": [
    "Customs requested a commercial invoice showing the actual transaction value.",
    "The supplier issued a commercial invoice for the imported equipment.",
    "The commercial invoice must match the goods described in the shipping documents."
  ],
  "site survey": [
    "The contractor conducted a site survey before designing the new store.",
    "The site survey revealed that additional electrical capacity was required.",
    "Can we complete the site survey before signing the lease?"
  ],
  "air conditioning unit": [
    "The air conditioning unit stopped working during the summer sales period.",
    "A technician inspected the air conditioning unit after staff reported a water leak.",
    "Replacing the air conditioning unit may reduce electricity consumption."
  ],
  "reach": [
    "The campaign achieved a reach of 120,000 unique users.",
    "Paid social media increased reach among younger customers.",
    "High reach alone does not prove that a campaign generated additional sales."
  ],
  "service failure": [
    "The company apologised for the service failure and offered a refund.",
    "A service failure occurred when the promised delivery slot was missed.",
    "The customer care team analysed complaints to prevent another service failure."
  ],
  "point of sale system": [
    "The point of sale system records each transaction at checkout.",
    "An outage in the point of sale system delayed card payments.",
    "The new point of sale system integrates directly with inventory management."
  ],
  "asset inventory": [
    "The facilities team reconciled the asset inventory with the physical count.",
    "The asset inventory lists each laptop, vehicle and item of office equipment.",
    "Missing serial numbers made the asset inventory difficult to verify."
  ],
  "average transaction value": [
    "Average transaction value increased after the bundle promotion.",
    "We calculated average transaction value by dividing sales revenue by the number of transactions.",
    "A fall in average transaction value may offset growth in customer traffic."
  ],
  "non-disclosure agreement": [
    "The consultant signed a non-disclosure agreement before receiving confidential documents.",
    "The non-disclosure agreement limits how commercial information may be shared.",
    "Legal reviewed the non-disclosure agreement before the due diligence process began."
  ],
  "purchase requisition": [
    "The store submitted a purchase requisition for replacement scanners.",
    "A purchase requisition must be approved before a purchase order is issued.",
    "Procurement returned the purchase requisition because the budget code was missing."
  ],
  "forklift": [
    "The operator inspected the forklift before starting the shift.",
    "A faulty forklift delayed unloading at the distribution centre.",
    "Only trained and authorised staff may operate the forklift."
  ],
  "forecast accuracy": [
    "Forecast accuracy improved after the team included promotional demand.",
    "Low forecast accuracy contributed to excess inventory in several stores.",
    "Supply planners measure forecast accuracy against actual demand."
  ],
  "cash register": [
    "The cashier counted the money in the cash register at closing time.",
    "The cash register failed to print receipts during the morning shift.",
    "Every refund processed through the cash register requires an audit trail."
  ],
  "gondola shelving": [
    "The store installed gondola shelving to improve product visibility.",
    "The merchandising team adjusted the gondola shelving for the seasonal range.",
    "The gondola shelving must not obstruct emergency exits."
  ],
  "shoplifting": [
    "The store introduced additional measures to prevent shoplifting.",
    "Staff reported suspected shoplifting to the loss prevention team.",
    "The company analyses shoplifting incidents to identify recurring patterns."
  ],
  "shopping cart": [
    "The customer abandoned the shopping cart when delivery charges appeared.",
    "The shopping cart automatically updates the total when a discount is applied.",
    "A technical error prevented shoppers from removing items from the shopping cart."
  ],
  "product specification sheet": [
    "The buyer checked the product specification sheet before approving the supplier.",
    "The product specification sheet lists the required ingredients and packaging dimensions.",
    "An outdated product specification sheet caused a disagreement over the delivered goods."
  ]
};
const sampledCorrections={
  "audit-review-the-engagement-scope": [
    "denetim görevinin kapsamını gözden geçirmek",
    "Before signing the engagement letter, review the engagement scope with the audit sponsor.",
    "The committee asked us to review the engagement scope after discovering a second warehouse.",
    "If management requests additional testing, review the engagement scope before committing more resources."
  ],
  "risk-review-the-risk-identification": [
    "risk belirleme sürecini gözden geçirmek",
    "Use the incident register to review the risk identification performed by each business unit.",
    "During the workshop, we will review the risk identification for the new distribution centre.",
    "The assurance team should review the risk identification whenever a major process changes."
  ],
  "category-review-the-demand-analysis": [
    "talep analizini gözden geçirmek",
    "Before placing the seasonal order, review the demand analysis for the previous two winters.",
    "Could we review the demand analysis against the latest point-of-sale data?",
    "The buyer asked the planner to review the demand analysis after the forecast overstated sales."
  ],
  "hr-review-the-payslip": [
    "maaş bordrosunu incelemek",
    "Employees can review the payslip through the secure payroll portal.",
    "If overtime appears to be missing, review the payslip alongside the approved time sheet.",
    "The payroll specialist will review the payslip before responding to the employee's query."
  ],
  "finance-track-net-profit": [
    "net kârı takip etmek",
    "The dashboard allows directors to track net profit by business unit.",
    "We track net profit after tax to evaluate the impact of higher borrowing costs.",
    "How will the finance team track net profit during the restructuring?"
  ],
  "trade-review-the-air-waybill": [
    "hava yolu taşıma senedini incelemek",
    "Please review the air waybill to confirm the consignee's address.",
    "The freight forwarder must review the air waybill before handing the shipment to the carrier.",
    "If the cargo weight differs from the booking, review the air waybill for discrepancies."
  ],
  "construction-review-the-as-built-drawing": [
    "gerçekleşen imalat çizimini incelemek",
    "The engineer will review the as-built drawing before approving the handover.",
    "To locate the concealed pipework, review the as-built drawing instead of the original design.",
    "Did the facilities manager review the as-built drawing after the electrical rerouting?"
  ],
  "maintenance-inspect-the-drive-belt": [
    "tahrik kayışını kontrol etmek",
    "Isolate the equipment before technicians inspect the drive belt for cracks.",
    "The mechanic returned to inspect the drive belt after hearing an unusual vibration.",
    "During scheduled servicing, inspect the drive belt for signs of uneven wear."
  ],
  "marketing-track-reach": [
    "erişimi takip etmek",
    "We track reach separately from impressions to measure how many people see the campaign.",
    "Can the analytics platform track reach across paid and organic channels?",
    "The brand manager used weekly reports to track reach among new customer segments."
  ],
  "customer-identify-the-incorrect-order": [
    "yanlış siparişi tespit etmek",
    "Ask for the confirmation number to identify the incorrect order.",
    "Customer support used the parcel label to identify the incorrect order in the dispatch system.",
    "If two orders share the same surname, identify the incorrect order by its unique reference."
  ],
  "it-configure-the-application-server": [
    "uygulama sunucusunu yapılandırmak",
    "The deployment script will configure the application server for the staging environment.",
    "Before you configure the application server, verify the approved security settings.",
    "How should we configure the application server to handle additional requests during the sale?"
  ],
  "admin-review-the-vehicle-logbook": [
    "araç kayıt defterini incelemek",
    "The fleet coordinator must review the vehicle logbook before approving fuel claims.",
    "To investigate excess mileage, review the vehicle logbook for the relevant period.",
    "The administrator asked to review the vehicle logbook after noticing missing journey records."
  ],
  "sales-review-the-sales-proposal": [
    "satış teklifini incelemek",
    "Please review the sales proposal before sending it to the prospective customer.",
    "The commercial director will review the sales proposal to check the proposed discounts.",
    "If the delivery schedule changes, review the sales proposal for any contractual commitments."
  ],
  "legal-review-the-licence-agreement": [
    "lisans sözleşmesini incelemek",
    "Legal counsel will review the licence agreement before the company installs the software.",
    "To determine whether sublicensing is permitted, review the licence agreement.",
    "Did the procurement manager ask legal to review the licence agreement for renewal clauses?"
  ],
  "procurement-review-the-bid-comparison": [
    "teklif karşılaştırmasını incelemek",
    "The tender committee must review the bid comparison before recommending a supplier.",
    "Please review the bid comparison to ensure that freight costs are treated consistently.",
    "If a quotation excludes installation, review the bid comparison on a like-for-like basis."
  ],
  "logistics-review-the-cycle-counting": [
    "döngüsel stok sayımı sürecini gözden geçirmek",
    "Warehouse supervisors will review the cycle counting results for high-value stock.",
    "After the inventory discrepancy, review the cycle counting procedure for missed locations.",
    "The operations manager asked us to review the cycle counting schedule before the peak season."
  ],
  "supply-track-stock-availability": [
    "stok bulunurluğunu takip etmek",
    "The planning dashboard helps us track stock availability across regional warehouses.",
    "Retailers track stock availability to identify products at risk of selling out.",
    "Can we track stock availability at individual store level rather than only in aggregate?"
  ],
  "store-inspect-the-cash-register": [
    "yazar kasayı kontrol etmek",
    "Before reopening the checkout, ask the technician to inspect the cash register.",
    "The duty manager will inspect the cash register for signs of physical damage.",
    "If the till drawer does not open correctly, inspect the cash register after disconnecting it safely."
  ],
  "merchandising-inspect-the-display-stand": [
    "teşhir standını kontrol etmek",
    "Staff must inspect the display stand for damage before placing heavy merchandise on it.",
    "The visual merchandiser will inspect the display stand after installing the seasonal signage.",
    "When products are moved to a new location, inspect the display stand for stability."
  ],
  "loss-identify-the-refund-fraud": [
    "iade işlemindeki hileyi tespit etmek",
    "Investigators compared receipts with transaction records to identify the refund fraud.",
    "Could the reviewed exception reports help identify the refund fraud across several branches?",
    "The audit trail enabled the team to identify the refund fraud without accusing unrelated employees."
  ],
  "ecommerce-configure-the-product-information-management-system": [
    "ürün bilgi yönetim sistemini yapılandırmak",
    "The catalogue manager will configure the product information management system to require product dimensions.",
    "Before you configure the product information management system, agree on the mandatory product attributes.",
    "We need to configure the product information management system for multilingual product descriptions."
  ],
  "quality-review-the-quality-control": [
    "kalite kontrol sürecini gözden geçirmek",
    "Following the customer complaints, review the quality control procedures for packaging integrity.",
    "The factory manager will review the quality control records before releasing the batch.",
    "During the supplier visit, we plan to review the quality control measures for temperature-sensitive products."
  ],
  "audit-audit-budget": [
    "denetim bütçesi",
    "The audit budget covers travel and specialist support for fieldwork.",
    "The audit committee approved an increase in the audit budget after the acquisition.",
    "A reduced audit budget may affect the number of high-risk locations tested."
  ],
  "category-promotional-calendar": [
    "promosyon takvimi",
    "The promotional calendar aligns price reductions with the supplier's campaign dates.",
    "Category managers adjusted the promotional calendar after the shipment was delayed.",
    "Does the promotional calendar include clearance events for discontinued products?"
  ],
  "hr-payslip": [
    "maaş bordrosu",
    "The payslip shows gross earnings, deductions and net pay.",
    "An employee reported that the payslip excluded an approved overtime payment.",
    "The payroll portal provides a separate payslip for each pay period."
  ],
  "finance-income-statement": [
    "gelir tablosu",
    "The income statement shows how higher wages affected operating profit.",
    "Investors compare the income statement with the previous year's results.",
    "Depreciation is recorded in the income statement even though it does not represent a current cash payment."
  ],
  "trade-insurance-certificate": [
    "sigorta belgesi",
    "The bank requested an insurance certificate before accepting the shipping documents.",
    "An insurance certificate confirms the stated coverage for the goods in transit.",
    "The importer noticed that the insurance certificate listed the wrong destination."
  ],
  "construction-site-diary": [
    "şantiye günlüğü",
    "The site diary recorded a two-hour interruption caused by heavy rain.",
    "The project manager consulted the site diary to confirm when the concrete was poured.",
    "A complete site diary documents daily progress, labour and relevant incidents."
  ],
  "maintenance-fault-diagnosis": [
    "arıza teşhisi",
    "Accurate fault diagnosis prevented an unnecessary replacement of the motor.",
    "The technician completed fault diagnosis using the recorded error codes.",
    "Intermittent electrical faults can make fault diagnosis more difficult."
  ],
  "marketing-impressions": [
    "gösterim sayısı",
    "The advertisement generated 50,000 impressions but only 600 clicks.",
    "Impressions count displays, not necessarily unique viewers.",
    "The campaign's impressions increased after the media budget was reallocated."
  ],
  "customer-billing-error": [
    "faturalama hatası",
    "A billing error resulted in the customer being charged twice.",
    "The service agent apologised for the billing error and arranged a correction.",
    "The team discovered a recurring billing error after comparing invoice totals with order records."
  ],
  "it-cpu-utilisation": [
    "işlemci kullanım oranı",
    "CPU utilisation exceeded 90 percent during the overnight batch process.",
    "The monitoring dashboard charts CPU utilisation alongside memory consumption.",
    "High CPU utilisation may indicate that the server needs workload optimisation."
  ],
  "admin-vehicle-logbook": [
    "araç kayıt defteri",
    "Drivers enter their starting and ending mileage in the vehicle logbook.",
    "The vehicle logbook helped reconstruct the journey associated with the fuel receipt.",
    "A missing entry in the vehicle logbook delayed approval of the travel claim."
  ],
  "sales-account-strategy": [
    "müşteri yönetim stratejisi",
    "The account strategy prioritises renewing the customer's existing service contract.",
    "Sales managers revised the account strategy after learning about the client's expansion plans.",
    "A clear account strategy should identify key stakeholders and realistic growth opportunities."
  ],
  "legal-contract-administration": [
    "sözleşme yönetimi",
    "Effective contract administration helps ensure that renewal deadlines are not missed.",
    "The legal team assigned responsibility for contract administration to a dedicated coordinator.",
    "Poor contract administration resulted in an invoice being paid despite an unfulfilled milestone."
  ],
  "procurement-supplier-catalogue": [
    "tedarikçi kataloğu",
    "The supplier catalogue lists alternative packaging sizes and unit prices.",
    "Buyers discovered a suitable replacement part in the supplier catalogue.",
    "The purchasing system imports approved items from the supplier catalogue."
  ],
  "logistics-conveyor-belt": [
    "konveyör bandı",
    "A damaged conveyor belt caused a temporary halt in parcel sorting.",
    "The conveyor belt transfers cartons from receiving to the inspection station.",
    "Maintenance staff scheduled a shutdown to replace the worn conveyor belt."
  ],
  "supply-service-level": [
    "hizmet seviyesi",
    "The planner adjusted safety stock to maintain the target service level.",
    "Demand volatility made the agreed service level harder to achieve.",
    "The team defined the service level as the proportion of orders filled on time."
  ],
  "store-storage-shelf": [
    "depolama rafı",
    "The bottom storage shelf was reserved for heavy boxes.",
    "A damaged storage shelf was taken out of service before anyone could use it.",
    "Staff placed the returned products on a clearly marked storage shelf."
  ],
  "merchandising-price-rail": [
    "fiyat etiketi rayı",
    "The price rail holds shelf labels directly below the corresponding products.",
    "A missing price rail made it difficult to display the correct promotional price.",
    "Staff replaced the damaged price rail during the shelf reset."
  ],
  "loss-employee-theft": [
    "çalışan kaynaklı hırsızlık",
    "Suspected employee theft was referred for an impartial investigation.",
    "Clear segregation of duties may reduce opportunities for employee theft.",
    "Loss prevention distinguishes confirmed employee theft from unexplained inventory discrepancies."
  ],
  "ecommerce-content-management-system": [
    "içerik yönetim sistemi",
    "The content management system allows editors to update product pages without changing code.",
    "Before the promotion went live, the content management system scheduled the new homepage banner.",
    "The retailer migrated its articles to a new content management system."
  ],
  "quality-label-error": [
    "etiket hatası",
    "A label error omitted an allergen declaration from the packaging.",
    "Quality assurance quarantined the affected batch after discovering a label error.",
    "The supplier investigated the label error and introduced an independent artwork check."
  ]
};
const expandedSampleCorrections={
  "audit-identify-the-duplicate-payment": [
    "mükerrer ödemeyi tespit etmek",
    "To detect a payment that has been made more than once for the same obligation.",
    "The auditor compared invoice references to identify the duplicate payment.",
    "Could you identify the duplicate payment in the supplier's reconciliation statement?",
    "Matching bank transactions to approved invoices helped finance identify the duplicate payment before requesting a refund."
  ],
  "risk-improve-the-risk-identification": [
    "risk belirleme sürecini iyileştirmek",
    "To make the process of identifying risks more thorough and effective.",
    "Lessons from the system outage will help improve the risk identification process.",
    "The facilitator asked each business unit how to improve the risk identification stage of the workshop.",
    "To improve the risk identification process for new products, invite specialists from legal and operations."
  ],
  "category-improve-the-product-delisting": [
    "ürünleri listeden çıkarma sürecini iyileştirmek",
    "To make the process of removing products from an assortment more effective.",
    "The buyer introduced stock clearance deadlines to improve the product delisting process.",
    "Could supplier notifications improve the product delisting procedure?",
    "To avoid obsolete listings online, improve the product delisting workflow across sales channels."
  ],
  "hr-improve-grievance-handling": [
    "çalışan şikâyetlerinin ele alınmasını iyileştirmek",
    "To make the process of receiving, investigating and resolving employee grievances more effective.",
    "HR introduced confidential reporting channels to improve grievance handling.",
    "Training supervisors to listen impartially can improve grievance handling.",
    "The employee survey identified several opportunities to improve grievance handling."
  ],
  "finance-improve-budgeting": [
    "bütçeleme sürecini iyileştirmek",
    "To make financial planning and forecasting more accurate and effective.",
    "Finance introduced rolling forecasts to improve budgeting.",
    "How could more reliable cost data improve budgeting for new branches?",
    "Department managers used prior-year variances to improve budgeting for seasonal expenses."
  ],
  "trade-improve-the-progress-monitoring": [
    "ilerleme takibini iyileştirmek",
    "To make the tracking of progress against planned milestones more effective.",
    "The freight forwarder proposed automated shipment updates to improve the progress monitoring process.",
    "To improve the progress monitoring of customs clearance, define a completion milestone for each declaration.",
    "The import manager asked whether shared carrier data could improve the progress monitoring of delayed orders."
  ],
  "construction-identify-the-structural-defect": [
    "yapısal kusuru tespit etmek",
    "To determine the location or nature of a defect in a building's structural elements.",
    "A qualified engineer inspected the damaged beam to identify the structural defect.",
    "The survey helped the design team identify the structural defect before repair work was approved.",
    "If cracks reappear after refurbishment, ask a structural specialist to identify the structural defect."
  ],
  "maintenance-identify-the-bearing-wear": [
    "rulman aşınmasını tespit etmek",
    "To detect or recognise deterioration of a bearing through appropriate inspection or monitoring.",
    "The technician examined vibration readings to identify the bearing wear.",
    "Regular condition monitoring can help engineers identify the bearing wear before the motor fails.",
    "The maintenance report describes how to identify the bearing wear using approved diagnostic methods."
  ],
  "marketing-improve-the-consumer-research": [
    "tüketici araştırmasını iyileştirmek",
    "To increase the relevance, reliability or usefulness of research into consumer behaviour.",
    "The agency expanded its interview sample to improve the consumer research.",
    "Could additional shopper feedback improve the consumer research for the new packaging design?",
    "The marketing team revised its questionnaire to improve the consumer research before product development began."
  ],
  "customer-identify-the-delivery-complaint": [
    "teslimatla ilgili şikâyeti tespit etmek",
    "To recognise or locate a specific customer complaint concerning delivery.",
    "Use the tracking reference to identify the delivery complaint in the service database.",
    "The agent asked for the order number to identify the delivery complaint accurately.",
    "Search the customer's previous messages to identify the delivery complaint before contacting the carrier."
  ],
  "it-configure-the-enterprise-resource-planning-system": [
    "kurumsal kaynak planlama sistemini yapılandırmak",
    "To set up an enterprise resource planning system according to an organisation's approved requirements.",
    "The implementation team will configure the enterprise resource planning system for the new legal entity.",
    "Before data migration, configure the enterprise resource planning system using the approved chart of accounts.",
    "How should we configure the enterprise resource planning system to support separate warehouse locations?"
  ],
  "admin-improve-the-facility-inspection": [
    "tesis denetim sürecini iyileştirmek",
    "To make the inspection of facilities more thorough, consistent or effective.",
    "The facilities manager added a condition checklist to improve the facility inspection process.",
    "To improve the facility inspection report, include photographs of defects and clear follow-up dates.",
    "The team proposed refresher training to improve the facility inspection of leased offices."
  ],
  "sales-improve-the-account-management": [
    "müşteri hesap yönetimini iyileştirmek",
    "To make the management of ongoing customer account relationships more effective.",
    "The sales director introduced quarterly customer reviews to improve the account management process.",
    "Shared records of customer preferences can help improve the account management of major clients.",
    "The team agreed on escalation responsibilities to improve the account management workflow."
  ],
  "legal-identify-the-unlawful-disclosure": [
    "hukuka aykırı bilgi ifşasını tespit etmek",
    "To establish or detect a disclosure of information that is contrary to applicable legal requirements.",
    "Legal counsel reviewed the incident evidence to identify the unlawful disclosure.",
    "The internal inquiry examined the recipient list to identify the unlawful disclosure of confidential information.",
    "Access records may help the investigators identify the unlawful disclosure, subject to applicable privacy requirements."
  ],
  "procurement-improve-the-purchase-approval": [
    "satın alma onay sürecini iyileştirmek",
    "To make the process of authorising purchases more consistent, efficient or effective.",
    "Procurement introduced value-based approval limits to improve the purchase approval process.",
    "Electronic signatures could improve the purchase approval workflow without removing necessary controls.",
    "To improve the purchase approval process for urgent orders, define authorised exceptions and document subsequent review."
  ],
  "logistics-improve-packing": [
    "paketleme işlemlerini iyileştirmek",
    "To make the preparation and protection of goods for shipment more effective.",
    "The warehouse changed its carton sizes to improve packing and reduce empty space.",
    "Could better protective materials improve packing for breakable products?",
    "The distribution centre analysed damage claims to improve packing before the next peak season."
  ],
  "supply-identify-the-delivery-delay": [
    "teslimat gecikmesini tespit etmek",
    "To determine which planned delivery has been or is likely to be late.",
    "The transport planner compared actual and scheduled arrival times to identify the delivery delay.",
    "A missed carrier scan helped the supply team identify the delivery delay before stock ran out.",
    "To identify the delivery delay, check the estimated arrival time against the latest supplier commitment."
  ],
  "store-improve-the-shelf-replenishment": [
    "raf ikmal sürecini iyileştirmek",
    "To make the restocking of sales shelves more timely and effective.",
    "The store rearranged backroom stock to improve the shelf replenishment process.",
    "Real-time stock alerts can improve the shelf replenishment of fast-selling products.",
    "The manager revised shift assignments to improve the shelf replenishment routine before busy periods."
  ],
  "merchandising-inspect-the-display-cabinet": [
    "teşhir dolabını kontrol etmek",
    "To examine a cabinet used to display merchandise for condition, cleanliness or suitability.",
    "Before installing the new collection, inspect the display cabinet for scratches.",
    "The visual merchandising team will inspect the display cabinet to confirm that the lighting works properly.",
    "If a customer reports damage, ask the store supervisor to inspect the display cabinet."
  ],
  "loss-identify-shoplifting": [
    "mağaza hırsızlığını tespit etmek",
    "To recognise or establish that merchandise has been stolen by a shopper, based on appropriate evidence.",
    "Staff are trained to identify shoplifting indicators without making unsupported accusations.",
    "The security team reviewed authorised incident records to identify shoplifting patterns across branches.",
    "Reliable evidence is necessary to identify shoplifting rather than merely assuming that stock discrepancies are theft."
  ],
  "ecommerce-configure-the-order-management-system": [
    "sipariş yönetim sistemini yapılandırmak",
    "To set the rules and options of a system that processes and tracks orders.",
    "The project team will configure the order management system to route orders to available warehouses.",
    "Before the pilot, configure the order management system for authorised cancellation and refund workflows.",
    "How can we configure the order management system to send accurate delivery notifications?"
  ],
  "quality-identify-the-packaging-defect": [
    "ambalaj kusurunu tespit etmek",
    "To recognise or locate a flaw in a product's packaging.",
    "Quality inspectors sampled the affected batch to identify the packaging defect.",
    "The plant manager asked the supplier to identify the packaging defect before replacing the materials.",
    "A seal integrity test helped the quality team identify the packaging defect responsible for the leakage."
  ]
};
export function applyReviewedCatalogExamples(dept){
 return {...dept,words:dept.words.map(w=>{const expanded=expandedSampleCorrections[w.id];if(expanded)return {...w,tr:expanded[0],definition:expanded[1],examples:expanded.slice(2)};const correction=sampledCorrections[w.id];if(correction)return {...w,tr:correction[0],examples:correction.slice(1)};return Object.hasOwn(examples,w.en.toLowerCase())?{...w,examples:[...examples[w.en.toLowerCase()]]}:w})};
}
