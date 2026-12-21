/*
 * Community Connector: the parts that change often.
 * Edited on Monday, Wednesday, and Friday updates. Each update is a pull request the owner approves.
 * Rules: every fact links to its official source; label lines RECORD / PATTERN / QUESTION;
 * anything not confirmed on an official page says "Still checking". Never invent a phone, email, or URL.
 */
window.CC_UPDATES = {
  lastUpdated: "2026-12-21",
  lastUpdatedLabel: "Monday, December 21, 2026",

  /* The site's contact address for neighbor tips, split in two as a light spam guard.
     The page joins them with "@". Owner's site address (not a personal address). */
  contactEmail: { user: "Therastatica", domain: "proton.me" },

  /* The brief: under 300 words, top two topics, one action for the week. */
  brief: {
    date: "Monday, December 21, 2026",
    html: `<p><strong>1. Jones Road hearing today, December 21.</strong> <strong>RECORD:</strong> County Council meets today at 3:00 PM in Council Chambers, 366 North Church Street, for a special meeting. The posted agenda lists a public hearing on the SC 1 Mining Site LLC development agreement for 300 Jones Road, then third reading of that ordinance. Public comment on the hearing is limited to 30 minutes total, five minutes per speaker (<a href="https://sc-spartanburgcounty.civicplus.com/AgendaCenter/ViewFile/Agenda/_12212026-2063?packet=true" target="_blank" rel="noopener">Dec 21 agenda packet</a>).</p>
      <p><strong>2. Community benefit payments.</strong> <strong>RECORD:</strong> the same agenda directs $4,915,500 in current-year community benefit payments to 46 organizations, including $1 million for City of Spartanburg park improvements and $1 million for Spartanburg Memorial Auditorium, with presentations to recipients (<a href="https://sc-spartanburgcounty.civicplus.com/AgendaCenter/ViewFile/Agenda/_12212026-2063?packet=true" target="_blank" rel="noopener">Dec 21 agenda packet</a>).</p>
      <p><strong>Coming up:</strong> <strong>RECORD:</strong> Spartanburg Water's posted 2027 rate schedule raises a typical in-city bill about $1.75 a month for water and $1.99 for sewer (5/8-inch meter, 5,600 gallons). Outside-city water rises about $2.95 (<a href="https://www.spartanburgwater.org/water-sewer-rates" target="_blank" rel="noopener">2027 rates</a>). No regular trash pickup Friday, December 25.</p>
      <p><strong>Your one action this week:</strong> if Jones Road matters to you, be in Council Chambers before 3:00 PM today or watch on the county YouTube channel listed in the agenda.</p>`
  },

  /* Meetings and deadlines, in date order. date = YYYY-MM-DD (used to fade past items). */
  meetings: [
    { date: "2026-12-08", dow: "Tue", label: "Dec 8", time: "2:15 PM",
      html: `<strong>SSSD Commission, then Commission of Public Works</strong><br>Commission Chambers, 200 Commerce St. The SSSD agenda listed a resolution setting sewer rates for 2027-2029.<br><a href="https://www.spartanburgwater.org/files/files/AgendaSewerDecember2026.pdf" target="_blank" rel="noopener">SSSD Dec 8 agenda (PDF)</a> · <a href="https://www.spartanburgwater.org/sssd-commission" target="_blank" rel="noopener">SSSD Commission page</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-08", dow: "Tue", label: "Dec 8", time: "5:30 PM",
      html: `<strong>City Board of Zoning Appeals (BZA)</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 8, 2026</span>` },
    { date: "2026-12-10", dow: "Thu", label: "Dec 10", time: "5:30 PM",
      html: `<strong>City HARB (Board of Architectural Design and Historic Review)</strong><br>650 Howard St · Agenda and packet posted · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-11", dow: "Fri", label: "Dec 11", time: "8:00 AM",
      html: `<strong>School District 5 Board: called meeting and Policy Committee</strong><br>District Five Administrative Office, 100 N. Danzler Rd, Duncan. Action item: "Consideration of Guaranteed Maximum Price #3 for the Replacement Duncan Elementary School of the Arts." The Policy Committee will review the Board Member Code of Ethics policy.<br><a href="https://spart5.schoolboard.net/node/3691" target="_blank" rel="noopener">Meeting notice and agenda</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-14", dow: "Mon", label: "Dec 14", time: "5:30 PM",
      html: `<strong>Spartanburg City Council</strong><br><strong>New location:</strong> Spartanburg Co. School District 7 Board Chambers, 610 Dupre Drive (per the agenda posted Dec 11). Items include a transit update and executive sessions on "Project Maple" (a potential residential development) and a contractual agreement. To speak during public comment, submit the online form by 12 PM (noon) the day of the meeting.<br><a href="https://spartanburgsc.api.civicclerk.com/v1/Meetings/GetMeetingFileStream(fileId=2949,plainText=false)" target="_blank" rel="noopener">Dec 14 agenda (PDF)</a> · <a href="https://www.cityofspartanburg.org/425/Agendas-Minutes" target="_blank" rel="noopener">Agendas and Minutes (public comment form)</a> <span class="ok">Checked Dec 14, 2026</span>` },
    { date: "2026-12-14", dow: "Mon", label: "Dec 14", time: "5:15 PM",
      html: `<strong>Spartanburg County Council</strong> (listed as the last regular meeting of 2026)<br>Council Chambers, 366 N Church St. <span class="chk">Still checking</span> Please confirm with the county before you go.<br><a href="https://www.spartanburgcounty.gov/DocumentCenter/View/105628/Council-Council-Meeting-Schedule-2026" target="_blank" rel="noopener">County Council meeting schedule 2026</a>` },
    { date: "2026-12-14", dow: "Mon", label: "Dec 14", time: "7:00 PM",
      html: `<strong>School District 1 Board of Trustees</strong><br>The agenda is posted. Regular meetings are held at the district administrative office, 121 Wheeler St, Campobello. Next after this: Feb 8 (no January meeting).<br><a href="https://www.spart1.org/page/board-of-trustees" target="_blank" rel="noopener">District 1 Board of Trustees page</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-17", dow: "Thu", label: "Dec 17", time: "5:30 PM",
      html: `<strong>City Planning Commission</strong><br>650 Howard St · <a href="https://spartanburgsc.portal.civicclerk.com" target="_blank" rel="noopener">City meeting portal</a> <span class="ok">Checked Dec 9, 2026</span>` },
    { date: "2026-12-21", dow: "Mon", label: "Dec 21", time: "3:00 PM",
      html: `<strong>Spartanburg County Council: Jones Road hearing</strong><br><strong>RECORD:</strong> special meeting, Council Chambers, 366 North Church Street. Public hearing on the SC 1 Mining Site LLC development agreement for 300 Jones Road (30 minutes total, five minutes per speaker), then third reading. The agenda also directs $4,915,500 in community benefit payments to 46 organizations.<br><a href="https://sc-spartanburgcounty.civicplus.com/AgendaCenter/ViewFile/Agenda/_12212026-2063?packet=true" target="_blank" rel="noopener">Dec 21 agenda packet</a> <span class="ok">Checked Dec 20, 2026</span>` },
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
