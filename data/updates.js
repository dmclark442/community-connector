/*
 * Community Connector: the parts that change often.
 * Edited on Monday, Wednesday, and Friday updates. Each update is a pull request the owner approves.
 * Rules: every fact links to its official source; label lines RECORD / PATTERN / QUESTION;
 * anything not confirmed on an official page says "Still checking". Never invent a phone, email, or URL.
 */
window.CC_UPDATES = {
  lastUpdated: "2026-12-09",
  lastUpdatedLabel: "Wednesday, December 9, 2026",

  /* The site's contact address for neighbor tips, split in two as a light spam guard.
     The page joins them with "@". Owner's site address (not a personal address). */
  contactEmail: { user: "Therastatica", domain: "proton.me" },

  /* The brief: under 300 words, top two topics, one action for the week. */
  brief: {
    date: "Wednesday, December 9, 2026",
    html: `<p><strong>1. Big night on Monday, December 14.</strong> City Council meets at 5:30 PM in the County Council Chambers, 366 N Church St (<a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">city meeting portal</a>). As of this morning the portal lists the meeting but no agenda has been posted. County Council is also listed for that evening at 5:15 PM <span class="chk">Still checking</span> (the county site blocked our reader).</p>
      <p><strong>2. Water outage follow-up.</strong> Spartanburg Water's governing board, the Commissioners of Public Works, posted an agenda for a called special meeting on November 23 with one item: discussion of a "large main failure at R.B. Simms Water Treatment Facility" (<a href="https://www.spartanburgwater.org/files/files/AgendaWaterSpecialCalledMeetingNovember23.2026_Nov.17.2026_rates_combined.pdf" target="_blank" rel="noopener">agenda PDF</a>). Minutes and a stated cause were not posted as of December 9 <span class="chk">Still checking</span> Separately, the water and sewer boards both had agendas to adopt rates for 2027-2029. The new rates are <span class="chk">Still checking</span> (see Community Updates #1).</p>
      <p><strong>Also this week:</strong> the City's Board of Architectural Design and Historic Review meets Thursday, December 10 at 5:30 PM, 650 Howard St, with its agenda and packet posted on the portal.</p>
      <p><strong>Your one action this week:</strong> If you would like to speak at City Council on December 14, fill out the city's public comment form by 12 PM (noon) that day (<a href="https://www.cityofspartanburg.org/425/Agendas-Minutes" target="_blank" rel="noopener">Agendas and Minutes page</a>).</p>`
  },

  /* Meetings and deadlines, in date order. date = YYYY-MM-DD (used to fade past items). */
  meetings: [
    { date: "2026-12-08", dow: "Tue", label: "Dec 8", time: "2:15 PM",
      html: `<strong>SSSD Commission, then Commission of Public Works</strong><br>Commission Chambers, 200 Commerce St. The SSSD agenda listed a resolution setting sewer rates for 2027-2029.<br><a href="https://www.spartanburgwater.org/files/files/AgendaSewerDecember2026.pdf" target="_blank" rel="noopener">SSSD Dec 8 agenda (PDF)</a> · <a href="https://www.spartanburgwater.org/sssd-commission" target="_blank" rel="noopener">SSSD Commission page</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-08", dow: "Tue", label: "Dec 8", time: "5:30 PM",
      html: `<strong>City Board of Zoning Appeals (BZA)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 8, 2026</span>` },
    { date: "2026-12-10", dow: "Thu", label: "Dec 10", time: "5:30 PM",
      html: `<strong>City HARB (Board of Architectural Design and Historic Review)</strong><br>650 Howard St · Agenda and packet posted · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-14", dow: "Mon", label: "Dec 14", time: "5:30 PM",
      html: `<strong>Spartanburg City Council</strong><br>County Council Chambers, 366 N Church St. To speak during public comment, submit the online form by 12 PM (noon) the day of the meeting. The agenda was not yet posted as of Dec 9.<br><a href="https://www.cityofspartanburg.org/425/Agendas-Minutes" target="_blank" rel="noopener">Agendas and Minutes (public comment form)</a> · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">Meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-14", dow: "Mon", label: "Dec 14", time: "5:15 PM",
      html: `<strong>Spartanburg County Council</strong> (listed as the last regular meeting of 2026)<br>Council Chambers, 366 N Church St. <span class="chk">Still checking</span> Both councils are listed for the same chambers that evening. Please confirm with the county before you go.<br><a href="https://www.spartanburgcounty.gov/DocumentCenter/View/105628/Council-Council-Meeting-Schedule-2026" target="_blank" rel="noopener">County Council meeting schedule 2026</a>` },
    { date: "2026-12-17", dow: "Thu", label: "Dec 17", time: "5:30 PM",
      html: `<strong>City Planning Commission</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-25", dow: "Fri", label: "Dec 25", time: "Holiday",
      html: `<strong>No regular trash pickup on Christmas Day</strong> (also none on New Year's Day, Fri Jan 1, 2027). See the shifted pickup days on the <a href="https://www.cityofspartanburg.org/163/Recycling" target="_blank" rel="noopener">city's Recycling page</a>. <span class="ok">Checked Dec 8, 2026</span>` },
    { date: "2027-01-05", dow: "Tue", label: "Jan 5", time: "5:30 PM",
      html: `<strong>City Design Review Board (DRB)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-05", dow: "Tue", label: "Jan 5", time: "6:00 PM",
      html: `<strong>District 7 Board of Trustees</strong> (expected)<br>The board meets the first Tuesday of each month, except July and December, at 6:00 PM, District Administration Building, 610 Dupre Drive. <span class="chk">Still checking</span> (the district website blocked our reader).<br><a href="https://www.spartanburg7.org/page/school-board/" target="_blank" rel="noopener">District 7 School Board page</a>` },
    { date: "2027-01-11", dow: "Mon", label: "Jan 11", time: "5:30 PM",
      html: `<strong>Spartanburg City Council</strong><br>366 N Church St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-12", dow: "Tue", label: "Jan 12", time: "5:30 PM",
      html: `<strong>City Board of Zoning Appeals (BZA)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span><br><strong>Same day:</strong> the SC General Assembly convenes (see Filing and Session).` },
    { date: "2027-01-14", dow: "Thu", label: "Jan 14", time: "5:30 PM",
      html: `<strong>City HARB</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-21", dow: "Thu", label: "Jan 21", time: "5:30 PM",
      html: `<strong>City Planning Commission</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-25", dow: "Mon", label: "Jan 25", time: "Expected",
      html: `<strong>Spartanburg City Council</strong> (expected)<br>The city's 2027 calendar says "City Council Meetings are the 2nd and 4th Monday of the month," so Jan 25 is expected. Not yet on the meeting portal. <span class="chk">Still checking</span><br><a href="https://www.cityofspartanburg.org/DocumentCenter/View/3476/City-Calendar-2027" target="_blank" rel="noopener">City Calendar 2027 (PDF)</a>` },
    { date: "2027-01-26", dow: "Tue", label: "Jan 26", time: "Proposed",
      html: `<strong>SSSD Commission</strong> (proposed)<br>200 Commerce St. The SSSD Commission's Dec 8 agenda proposed a 2027 schedule starting Jan 26 (then Feb 23, Mar 23, Apr 27, May 25, Jun 22, no July, Aug 24, Sep 21, Oct 26, no November, Dec 7). Whether it was adopted is <span class="chk">Still checking</span> The Commissioners of Public Works usually meet right after the SSSD.<br><a href="https://www.spartanburgwater.org/files/files/AgendaSewerDecember2026.pdf" target="_blank" rel="noopener">SSSD Dec 8 agenda (PDF)</a>` },
    { date: "2027-02-02", dow: "Tue", label: "Feb 2", time: "5:30 PM",
      html: `<strong>City Design Review Board (DRB)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-08", dow: "Mon", label: "Feb 8", time: "5:30 PM",
      html: `<strong>Spartanburg City Council</strong><br>366 N Church St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-09", dow: "Tue", label: "Feb 9", time: "5:30 PM",
      html: `<strong>City Board of Zoning Appeals (BZA)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-11", dow: "Thu", label: "Feb 11", time: "5:30 PM",
      html: `<strong>City HARB</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-18", dow: "Thu", label: "Feb 18", time: "5:30 PM",
      html: `<strong>City Planning Commission</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-11-01", dow: "Nov", label: "2027", time: "Date: Still checking",
      html: `<strong>City of Spartanburg municipal election</strong><br>Which council seats are up, the election date, and the candidate filing window are <span class="chk">Still checking</span> The Mayor and council members serve staggered 4-year terms (<a href="https://www.cityofspartanburg.org/316/City-Council" target="_blank" rel="noopener">City Council page</a>).` }
  ]
};
