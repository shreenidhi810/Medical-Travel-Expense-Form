const pocketClaimData = {
  workerAppId: "712041",
  submitted: "March 28, 2024 20:43",
  claimNumber: "20042047",
  workerName: "Madeleine Willson",

  prescriptionDrugs: [
    ["Naproxen", "February 28, 2024", "February 29, 2024", "Dr. Best", "$20.00"]
  ],

  overCounterDrugs: [
    ["Advil", "March 28, 2024", "$8.00", "Shoppers Drug Mart", "Pain"]
  ],

  medicalSupplies: [
    ["Tensor", "February 28, 2024", "Yes", "Dr. Best", "$10.00", "Shoppers Drug Mart"]
  ],

  parking: [
    ["333 St Mary Ave, Winnipeg MB R3C 4A5, Canada", "March 28, 2024", "$10.00", "Yes", "12245"]
  ],

  mileage: [
    [
      "March 28, 2024",
      "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada",
      "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada",
      "20 km"
    ]
  ],

  busTaxi: [
    [
      "March 28, 2024",
      "",
      "HSC Winnipeg Women's Hospital, 665 William Ave, Winnipeg MB R3E 0Z2, Canada",
      "Bus",
      "$3.00"
    ],
    [
      "March 27, 2024",
      "25 Furby St, Winnipeg MB R3C 2A2, Canada",
      "440 Edmonton St, Winnipeg MB R3B 2M4, Canada",
      "Taxi",
      "$15.00"
    ]
  ]
};

const stretchClaimData = JSON.parse(JSON.stringify(pocketClaimData));

stretchClaimData.prescriptionDrugs.push(
  ["Amoxicillin", "March 02, 2024", "March 03, 2024", "Dr. Best", "$31.50"]
);

stretchClaimData.overCounterDrugs.push(
  ["Vitamin D", "March 15, 2024", "$12.25", "Health Plus", "Recovery"]
);

stretchClaimData.medicalSupplies.push(
  ["Wrist brace", "March 18, 2024", "Yes", "Dr. Kent", "$28.00", "MedCare Store"]
);

stretchClaimData.parking.push(
  ["820 Sherbrook St, Winnipeg MB R3A 1R9, Canada", "March 18, 2024", "$6.50", "No", "-"]
);

stretchClaimData.mileage.push(
  [
    "March 18, 2024",
    "HSC, 820 Sherbrook St, Winnipeg MB R3A 1R9, Canada",
    "WCB, 333 Broadway, Winnipeg MB R3C 4W3, Canada",
    "18 km"
  ]
);

function knitExpenseGrid(headings, rows, widths) {
  const headingHtml = headings.map((heading, index) => {
    return `<th style="width:${widths[index]}">${heading}</th>`;
  }).join("");

  const rowHtml = rows.map((row) => {
    const cells = row.map((cell) => {
      return `<td>${cell || "&nbsp;"}</td>`;
    }).join("");

    return `<tr>${cells}</tr>`;
  }).join("");

  return `
    <div class="table-wrap">
      <table class="report-table">
        <thead>
          <tr>${headingHtml}</tr>
        </thead>
        <tbody>
          ${rowHtml}
        </tbody>
      </table>
    </div>
  `;
}

function stampExpenseBlock(title, headings, rows, widths, note = "") {
  return `
    <section class="expense-section">
      <h2>${title}</h2>
      ${note ? `<p class="help-text">${note}</p>` : ""}
      ${knitExpenseGrid(headings, rows, widths)}
    </section>
  `;
}

function pinPageSignature(request, page, totalPages) {
  return `
    <footer class="page-footer">
      <span>Worker App ID: ${request.workerAppId}</span>
      <span class="submitted">Submitted: ${request.submitted}</span>
      <span class="page-number">Page ${page} of ${totalPages}</span>
    </footer>
  `;
}

function unfoldClaimSheets(request) {
  const pageOne = `
    <article class="sheet">
      <header class="letterhead">
        <div class="brand-mark">
          <img src="logo.jpeg" alt="Workers Compensation Board of Manitoba logo">
        </div>

        <div class="office-address">
          333 Broadway<br>
          Winnipeg, MB R3C 4W3<br>
          Phone: (204) 954-4321<br>
          Toll Free: 1-855-954-4321<br>
          wcb.mb.ca
        </div>

        <div class="form-title">
          <h1>Medical &amp; Travel Expense<br>Request</h1>
          <span class="claim-box">Claim No. ${request.claimNumber}</span>
        </div>
      </header>

      <p class="request-note">
        <span class="data-text">${request.workerName}</span>
        requested reimbursement for the following medical and/or travel expenses:
      </p>

      ${stampExpenseBlock(
        "Prescription Drugs",
        ["Drug Name", "Prescription Date", "Date Purchased", "Healthcare Provider Name", "Paid Amount"],
        request.prescriptionDrugs,
        ["20%", "17%", "17%", "32%", "14%"]
      )}

      ${stampExpenseBlock(
        "Over-the-Counter Drugs",
        ["Drug Name", "Date Purchased", "Paid Amount", "Seller's Name", "Reason for Purchasing"],
        request.overCounterDrugs,
        ["20%", "16%", "11%", "23%", "30%"]
      )}

      ${stampExpenseBlock(
        "Bandages, Braces or Other Medical Supplies",
        ["Item Purchased", "Date Purchased", "Was this Prescribed?", "Healthcare Provider Name", "Paid Amount", "Seller's Name"],
        request.medicalSupplies,
        ["19%", "10%", "10%", "23%", "11%", "27%"]
      )}

      ${stampExpenseBlock(
        "Parking for Medical Appointments",
        ["Address of Healthcare Provider/Medical Facility", "Date", "Paid Amount", "Meter Used?", "Meter Number"],
        request.parking,
        ["38%", "17%", "13%", "12%", "20%"]
      )}

      ${stampExpenseBlock(
        "Mileage to Medical Appointments",
        ["Appointment Date", "Address of Healthcare Provider/Medical Facility", "Address of Workplace", "Number of km (Round Trip)"],
        request.mileage,
        ["15%", "33%", "30%", "22%"],
        "The WCB will generally reimburse only those transportation costs which are in excess of costs that would be incurred by the worker while travelling to and from work."
      )}

      ${pinPageSignature(request, 1, 2)}
    </article>
  `;

  const pageTwo = `
    <article class="sheet">
      ${stampExpenseBlock(
        "Bus or Taxi Fare for Medical Appointments*",
        [
          "Appointment Date",
          "Address of Starting Point",
          "Address of Healthcare Provider/Medical Facility",
          "Bus or Taxi (indicate one)",
          "Total Fare Paid"
        ],
        request.busTaxi,
        ["14%", "29%", "34%", "13%", "10%"],
        "*Note: Pre-approval is required from your WCB representative to claim taxi fare(s)."
      )}

      <div class="privacy-row">
        <input type="checkbox" checked aria-label="Privacy notice accepted">
        I understand that the <a href="#privacy">Privacy Notice</a> applies to the personal information collected in this document.
      </div>

      ${pinPageSignature(request, 2, 2)}
    </article>
  `;

  document.getElementById("claimCanvas").innerHTML = pageOne + pageTwo;
}

unfoldClaimSheets(pocketClaimData);

document.getElementById("basicDataBtn").addEventListener("click", () => {
  unfoldClaimSheets(pocketClaimData);
});

document.getElementById("moreDataBtn").addEventListener("click", () => {
  unfoldClaimSheets(stretchClaimData);
});