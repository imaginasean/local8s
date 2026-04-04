function cleanAlertText(text: string): string {
  if (!text) return "";
  return text
    .replace(/\r/g, "")
    .replace(/\n{3,}/g, "\n\n") // Max two newlines
    .replace(/ +/g, " ")        // Collapse multiple spaces
    .trim();
}

function paginateAlertText(text: string): string[] {
  const cleaned = cleanAlertText(text);
  if (!cleaned) return [];

  const pages: string[] = [];
  const maxLen = 160;
  
  let current = cleaned;
  while (current.length > 0) {
    if (current.length <= maxLen) {
      pages.push(current);
      break;
    }
    
    // Find a good breaking point (newline or space) near maxLen
    let breakIdx = current.lastIndexOf("\n\n", maxLen);
    if (breakIdx === -1 || breakIdx < maxLen / 2) {
      breakIdx = current.lastIndexOf("\n", maxLen);
    }
    if (breakIdx === -1 || breakIdx < maxLen / 2) {
      breakIdx = current.lastIndexOf(" ", maxLen);
    }
    
    // If no good break point, force break
    if (breakIdx === -1) breakIdx = maxLen;

    pages.push(current.slice(0, breakIdx).trim());
    current = current.slice(breakIdx).trim();
  }

  // Cap at 4 pages so we don't hold the user hostage forever on a giant alert
  return pages.slice(0, 4);
}

const desc = "SEVERE THUNDERSTORM WATCH 97 REMAINS VALID UNTIL 9 PM EDT THIS\nEVENING FOR THE FOLLOWING AREAS\n\nIN OHIO THIS WATCH INCLUDES 5 COUNTIES\n\nIN CENTRAL OHIO\n\nDELAWARE              FRANKLIN              LICKING\nMADISON               UNION\n\nTHIS INCLUDES THE CITIES OF DELAWARE, DOWNTOWN COLUMBUS, LONDON,\nMARYSVILLE, NEWARK, PLAIN CITY, AND WEST JEFFERSON.";

console.log(paginateAlertText(desc));
