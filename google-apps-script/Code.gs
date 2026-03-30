function doPost(e) {
  try {
    var sheetName = "responses";
    var spreadsheet = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = spreadsheet.getSheetByName(sheetName) || spreadsheet.insertSheet(sheetName);

    var data = JSON.parse(e.postData.contents);

    if (sheet.getLastRow() === 0) {
      sheet.appendRow([
        "submittedAt",
        "totalScore",
        "riskLevel",
        "urgent",
        "q1",
        "q2",
        "q3",
        "q4",
        "q5",
        "q6",
        "q7",
        "q8",
        "q9",
        "q10",
        "q11",
        "q12",
        "q13",
        "q14",
        "q15",
      ]);
    }

    sheet.appendRow([
      data.submittedAt || "",
      data.totalScore || "",
      data.riskLevel || "",
      data.urgent || "",
      data.answers.q1 || "",
      data.answers.q2 || "",
      data.answers.q3 || "",
      data.answers.q4 || "",
      data.answers.q5 || "",
      data.answers.q6 || "",
      data.answers.q7 || "",
      data.answers.q8 || "",
      data.answers.q9 || "",
      data.answers.q10 || "",
      data.answers.q11 || "",
      data.answers.q12 || "",
      data.answers.q13 || "",
      data.answers.q14 || "",
      data.answers.q15 || "",
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ success: true }))
      .setMimeType(ContentService.MimeType.JSON);
  } catch (error) {
    return ContentService
      .createTextOutput(
        JSON.stringify({
          success: false,
          message: error.message,
        })
      )
      .setMimeType(ContentService.MimeType.JSON);
  }
}
