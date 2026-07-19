function GetCorrectDateFormat(element) {
  const month = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const start = new Date(element.startDate);
  const startMonth = month[start.getMonth()].toString();
  const startYear = start.getFullYear().toString();

  const end = new Date(element.endDate);
  const endMonth = month[end.getMonth()].toString();
  const endYear = end.getFullYear().toString();

  const finalVersion =
    startMonth + " " + startYear + " - " + endMonth + " " + endYear;

  return finalVersion;
}

export default GetCorrectDateFormat;
