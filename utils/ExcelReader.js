const XLSX = require('xlsx');
const path = require('path');

function getTestData(sheetName) {

    const filePath = path.join(__dirname, '../data/TestData.xlsx');

    const workbook = XLSX.readFile(filePath);

    const worksheet = workbook.Sheets['Sheet1'];

    return XLSX.utils.sheet_to_json(worksheet);
}

module.exports = { getTestData };