/*
 * Community Connector: the parts that change often.
 * Edited on Monday, Wednesday, and Friday updates. Each update is a pull request the owner approves.
 * Rules: every fact links to its official source; label lines RECORD / PATTERN / QUESTION;
 * anything not confirmed on an official page says "Still checking". Never invent a phone, email, or URL.
 */
window.CC_UPDATES = {
  lastUpdated: "2026-12-30",
  lastUpdatedLabel: "Wednesday, December 30, 2026",

  /* The site's contact address for neighbor tips, split in two as a light spam guard.
     The page joins them with "@". Owner's site address (not a personal address). */
  contactEmail: { user: "Therastatica", domain: "proton.me" },

  /* The brief: under 300 words, top two topics, one action for the week. */
  brief: {
    date: "Wednesday, December 30, 2026",
    html: `<p><strong>1. Cold-weather shelter, two nights left.</strong> <strong>QUESTION:</strong> Spartanburg County's extreme cold weather shelter at the Northwest Center, 701 Saxon Avenue, is reported open tonight and Thursday night, December 30 and 31, from 7 p.m. to 7:30 a.m. Guests must arrive on the 6:30 p.m. bus from 150 S. Forest Street (no walk-ins); a cot, blanket and meal are provided, and officials ask people who can stay at Miracle Hill or another shelter to go there first (<a href="https://dailyspartanburg.com/news/2026-12-29/cold-weather-shelter" target="_blank" rel="noopener">Daily Spartanburg, Dec 29</a>; <a href="https://www.herespartanburg.com/2026/12/30/spartanburg-sc-cold-weather-shelter-through-dec-31/" target="_blank" rel="noopener">Here Spartanburg, Dec 30</a>). No county page confirming this was found, so it is Still checking.</p>
      <p><strong>2. AIB community-benefit payment coming due.</strong> <strong>QUESTION:</strong> Reporting on the December 14 AIB approvals says the agreements require a $1 million county payment on or before January 7, 2027 (<a href="https://www.wssbradio.org/news-from-south-carolina/2026-12-15/six-data-centers-now-planned-for-spartanburg-county?_amp=true" target="_blank" rel="noopener">WSSB/SC Public Radio, Dec 15</a>), while other reporting put $3 million due before January 2 (<a href="https://dailyspartanburg.com/local-news/editions/12-15-2026" target="_blank" rel="noopener">Daily Spartanburg, Dec 15</a>). The December 14 County Council minutes still have not turned up, so the amount and date are Still checking until the minutes or adopted agreements post.</p>
      <p><strong>Your one action this week:</strong> If you know someone who needs a warm place Wednesday or Thursday night, please pass along the 6:30 p.m. bus from 150 S. Forest Street. December 14 AIB minutes and December 8 water minutes: Still checking.</p>`
  },

  /* Meetings and deadlines, in date order. date = YYYY-MM-DD (used to fade past items). */
  meetings: [
    { date: "2026-12-25", dow: "Fri", label: "Dec 25", time: "Holiday",
      html: `<strong>No regular trash pickup on Christmas Day</strong> (also none on New Year's Day, Fri Jan 1, 2027). See the shifted pickup days on the <a href="https://www.cityofspartanburg.org/163/Recycling" target="_blank" rel="noopener">city's Recycling page</a>. <span class="ok">Checked Dec 8, 2026</span>` },
    { date: "2027-01-04", dow: "Mon", label: "Jan 4", time: "6:00 PM",
      html: `<strong>School District 4 Board of Trustees</strong><br>Woodruff High School, room 130, 1501 Cross Anchor Rd, Woodruff. (No December meeting.)<br><a href="https://www.spartanburg4.org/departments/school-board/school-board-meeting-dates" target="_blank" rel="noopener">District 4 meeting dates</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-05", dow: "Tue", label: "Jan 5", time: "5:30 PM",
      html: `<strong>City Design Review Board (DRB)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-01-05", dow: "Tue", label: "Jan 5", time: "6:00 PM",
      html: `<strong>School District 7 Board of Trustees</strong><br>District Administration Building, 610 Dupre Dr. To speak, sign up the day of the meeting at the District Office or call 864-594-4405. Livestreamed on Zoom; the link is posted 24 hours before. (No December meeting.)<br><a href="https://www.spartanburg7.org/page/school-board/" target="_blank" rel="noopener">District 7 School Board page</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-11", dow: "Mon", label: "Jan 11", time: "5:30 PM",
      html: `<strong>Spartanburg City Council</strong><br>366 N Church St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-01-11", dow: "Mon", label: "Jan 11", time: "7:00 PM",
      html: `<strong>School District 3 and School District 6 Boards</strong> (two separate meetings)<br>District 3: district administration office, 3535 Clifton Glendale Rd. District 6: Board Conference Room, 1390 Cavalier Way, Roebuck.<br><a href="https://www.spartanburg3.org/o/scsd3/page/board-meeting-dates" target="_blank" rel="noopener">District 3 meeting dates</a> · <a href="https://www.spart6.org/apps/pages/index.jsp?uREC_ID=990876&amp;type=d&amp;pREC_ID=1306843" target="_blank" rel="noopener">District 6 meeting schedule</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-12", dow: "Tue", label: "Jan 12", time: "5:30 PM",
      html: `<strong>City Board of Zoning Appeals (BZA)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span><br><strong>Same day:</strong> the SC General Assembly convenes (see Filing and Session).` },
    { date: "2027-01-12", dow: "Tue", label: "Jan 12", time: "Time: Still checking",
      html: `<strong>School District 2 Board of Trustees</strong><br>Listed on the district's board portal. The time is not posted yet; the November meeting started at 7:00 PM at the District Two Administrative Office, 3231 Old Furnace Rd. <span class="chk">Still checking</span><br><a href="https://spart2.community.diligentoneplatform.com/portal/" target="_blank" rel="noopener">District 2 board portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-01-14", dow: "Thu", label: "Jan 14", time: "5:30 PM",
      html: `<strong>City HARB</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-01-19", dow: "Tue", label: "Jan 19", time: "Proposed",
      html: `<strong>SSSD Commission</strong> (proposed first meeting of 2027)<br>200 Commerce St. The SSSD Commission page lists the 2027 dates as "subject to approval at the January 19, 2027 meeting" (then Feb 23, Mar 23, Apr 27, May 25, Jun 22, no July, Aug 24, Sep 21, Oct 26, no November, Dec 7), and says the April, May and June dates may be amended. The Commission of Public Works meetings follow the SSSD meetings. The start time is <span class="chk">Still checking</span><br><a href="https://www.spartanburgwater.org/sssd-commission" target="_blank" rel="noopener">SSSD Commission page</a> <span class="ok">Checked Dec 11, 2026</span>` },
    { date: "2027-01-21", dow: "Thu", label: "Jan 21", time: "5:30 PM",
      html: `<strong>City Planning Commission</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-01-25", dow: "Mon", label: "Jan 25", time: "Expected",
      html: `<strong>Spartanburg City Council</strong> (expected)<br>The city's 2027 calendar says "City Council Meetings are the 2nd and 4th Monday of the month," so Jan 25 is expected. Not yet on the meeting portal. <span class="chk">Still checking</span><br><a href="https://www.cityofspartanburg.org/DocumentCenter/View/3476/City-Calendar-2027" target="_blank" rel="noopener">City Calendar 2027 (PDF)</a>` },
    { date: "2027-01-25", dow: "Mon", label: "Jan 25", time: "6:30 PM",
      html: `<strong>School District 5 Board of Trustees</strong> (School Board Appreciation)<br>Duncan Elementary School unless otherwise noted. (No December meeting.)<br><a href="https://spart5.schoolboard.net/node/3677" target="_blank" rel="noopener">District 5 2026-27 meeting dates</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-01", dow: "Mon", label: "Feb 1", time: "6 PM / 7 PM",
      html: `<strong>School District 4 (6:00 PM) and School District 6 (7:00 PM) Boards</strong><br>District 4: Woodruff High School, room 130. District 6: 1390 Cavalier Way, Roebuck.<br><a href="https://www.spartanburg4.org/departments/school-board/school-board-meeting-dates" target="_blank" rel="noopener">District 4 meeting dates</a> · <a href="https://www.spart6.org/apps/pages/index.jsp?uREC_ID=990876&amp;type=d&amp;pREC_ID=1306843" target="_blank" rel="noopener">District 6 meeting schedule</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-02", dow: "Tue", label: "Feb 2", time: "5:30 PM",
      html: `<strong>City Design Review Board (DRB)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-02-02", dow: "Tue", label: "Feb 2", time: "6:00 PM",
      html: `<strong>School District 7 Board of Trustees</strong><br>610 Dupre Dr. Livestreamed on Zoom; the link is posted 24 hours before.<br><a href="https://www.spartanburg7.org/page/school-board/" target="_blank" rel="noopener">District 7 School Board page</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-08", dow: "Mon", label: "Feb 8", time: "5:30 PM",
      html: `<strong>Spartanburg City Council</strong><br>366 N Church St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-02-08", dow: "Mon", label: "Feb 8", time: "7:00 PM",
      html: `<strong>School District 1 Board of Trustees</strong><br><a href="https://www.spart1.org/page/board-of-trustees" target="_blank" rel="noopener">District 1 Board of Trustees page</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-09", dow: "Tue", label: "Feb 9", time: "5:30 PM",
      html: `<strong>City Board of Zoning Appeals (BZA)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-02-09", dow: "Tue", label: "Feb 9", time: "Time: Still checking",
      html: `<strong>School District 2 Board of Trustees</strong><br>Listed on the board portal; time not yet posted. <span class="chk">Still checking</span><br><a href="https://spart2.community.diligentoneplatform.com/portal/" target="_blank" rel="noopener">District 2 board portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-11", dow: "Thu", label: "Feb 11", time: "5:30 PM",
      html: `<strong>City HARB</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-02-15", dow: "Mon", label: "Feb 15", time: "7:00 PM",
      html: `<strong>School District 3 Board of Trustees</strong><br><a href="https://www.spartanburg3.org/o/scsd3/page/board-meeting-dates" target="_blank" rel="noopener">District 3 meeting dates</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-02-18", dow: "Thu", label: "Feb 18", time: "5:30 PM",
      html: `<strong>City Planning Commission</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 18, 2026</span>` },
    { date: "2027-02-22", dow: "Mon", label: "Feb 22", time: "6:30 PM",
      html: `<strong>School District 5 Board of Trustees</strong><br>Duncan Elementary School unless otherwise noted.<br><a href="https://spart5.schoolboard.net/node/3677" target="_blank" rel="noopener">District 5 2026-27 meeting dates</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2027-11-01", dow: "Nov", label: "2027", time: "Date: Still checking",
      html: `<strong>City of Spartanburg municipal election</strong><br>Which council seats are up, the election date, and the candidate filing window are <span class="chk">Still checking</span> The Mayor and council members serve staggered 4-year terms (<a href="https://www.cityofspartanburg.org/316/City-Council" target="_blank" rel="noopener">City Council page</a>).` }
  ]
};
