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
export function applyReviewedCatalogExamples(dept){
 return {...dept,words:dept.words.map(w=>Object.hasOwn(examples,w.en.toLowerCase())?{...w,examples:[...examples[w.en.toLowerCase()]]}:w)};
}
