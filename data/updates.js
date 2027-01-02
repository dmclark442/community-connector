/*
 * Community Connector: the parts that change often.
 * Edited on Monday, Wednesday, and Friday updates. Each update is a pull request the owner approves.
 * Rules: every fact links to its official source; label lines RECORD / PATTERN / QUESTION;
 * anything not confirmed on an official page says "Still checking". Never invent a phone, email, or URL.
 */
window.CC_UPDATES = {
  lastUpdated: "2027-01-01",
  lastUpdatedLabel: "Friday, January 1, 2027",

  /* The site's contact address for neighbor tips, split in two as a light spam guard.
     The page joins them with "@". Owner's site address (not a personal address). */
  contactEmail: { user: "Therastatica", domain: "proton.me" },

  /* The brief: under 300 words, top two topics, one action for the week. */
  brief: {
    date: "Friday, January 1, 2027",
    html: `<p><strong>1. AIB community-benefit money: a deadline lands tomorrow, and the amounts still don't line up.</strong> <strong>QUESTION:</strong> At the Dec. 14 County Council meeting, AIB's Pierre DuBois said: "The first three million is due by January second," part of $39 million in community benefit payments from the three new projects (<a href="https://opensouthcarolina.org" target="_blank" rel="noopener">Dec. 14 meeting transcript</a>). South Carolina Public Radio, reading the contracts, reported a different schedule: $1 million on or before Jan. 7, another $500,000 within 30 days of that payment, and about $964,286 a year in years 2–15 (<a href="https://www.wssbradio.org/news-from-south-carolina/2026-12-15/six-data-centers-now-planned-for-spartanburg-county?_amp=true" target="_blank" rel="noopener">WSSB/SC Public Radio, Dec 15</a>). Both may be describing different pots of money, but no county primary document posted so far settles which amount is due, to whom, and by when. Still checking.</p>
      <p><strong>2. 2027 water and sewer rates are now on Spartanburg Water's own page.</strong> <strong>RECORD:</strong> Spartanburg Water now publishes its 2027 rates. For a typical 5/8-inch meter using 5,600 gallons a month, the utility says water rises about $1.75 a month inside the city and $2.95 outside, and sewer rises about $1.99 a month (<a href="https://www.spartanburgwater.org/water-sewer-rates" target="_blank" rel="noopener">Spartanburg Water, Rates &amp; Fees</a>, checked Jan. 1, 2027). The Dec. 8 board minutes behind the vote are still the missing primary document, so the vote itself stays Still checking.</p>
      <p><strong>Your one action this week:</strong> Watch for the county's confirmation of the first AIB payment this week. If nothing posts by Jan. 7, that silence is itself worth a records request — draft only, you send it.</p>`
  },

  /* Meetings and deadlines, in date order. date = YYYY-MM-DD (used to fade past items). */
  meetings: [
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
  ],

  /* Local church events open to the public. Source: the church's own website only.
     Weekly events go first, then single dates in order. end = last day, YYYY-MM-DD:
     the page hides an item after that day. Leave end out only if the church gives no end date. */
  churchEvents: [
    { dow: "Every", label: "Wed", time: "9:30-11 AM",
      html: `<strong>Food Pantry and Free Medical Clinic</strong><br>St. Matthew's Episcopal Church, 101 St. Matthew's Lane, Spartanburg. Open to anyone in need every Wednesday, rain or shine.<br><a href="https://stmatthewsepiscopal.org/need-help" target="_blank" rel="noopener">St. Matthew's food pantry and clinic page</a> <span class="ok">Checked Jan 2, 2027</span>` },
    { end: "2027-01-27", dow: "Wed", label: "Jan 6-27", time: "6:00 PM",
      html: `<strong>Wednesday Night Dinners</strong><br>Episcopal Church of the Advent, 141 Advent St, Spartanburg. Dates listed: Jan 6, 13, 20, and 27. $10; $5 for ages 4-12; free for ages 3 and under. Reserve by noon on the Monday before.<br><a href="https://churchofadvent.org/wednesday-night-dinners-reservations-2/" target="_blank" rel="noopener">Church of the Advent dinner page</a> <span class="ok">Checked Jan 2, 2027</span>` },
    { start: "2027-01-06", end: "2027-03-03", dow: "Wed from", label: "Jan 6", time: "10 AM or 6 PM",
      html: `<strong>Women's study: "He Speaks to Me"</strong><br>First Baptist Spartanburg, 250 E Main St, Room 201. Eight weeks, Jan 6 through Mar 3, with no class Feb 17. Free to register; you buy the book. Childcare is $15 per child, by registration.<br><a href="https://fbs.churchcenter.com/registrations/events/4074910" target="_blank" rel="noopener">First Baptist registration page</a> <span class="ok">Checked Jan 2, 2027</span>` },
    { start: "2027-01-10", end: "2027-01-10", dow: "Sun", label: "Jan 10", time: "3 services",
      html: `<strong>Welcome Home Sunday</strong><br>The Purpose Place, 105 Southport Road, Spartanburg. Services at 8:30 AM, 10:15 AM, and 12:00 PM.<br><a href="https://www.mytpp.org/welcomehome" target="_blank" rel="noopener">The Purpose Place event page</a> <span class="ok">Checked Jan 2, 2027</span>` },
    { start: "2027-01-13", end: "2027-01-13", dow: "Wed", label: "Jan 13", time: "5:30 PM",
      html: `<strong>Wednesday family meals resume</strong><br>Westminster Presbyterian Church, 309 Fernwood Drive, Spartanburg. $8 per adult, $2 per child, $30 family limit. Sign up by 6:00 PM on the Monday before. Church office: <a href="tel:+18645854186">864-585-4186</a>.<br><a href="https://www.wpcspartanburg.org/" target="_blank" rel="noopener">Westminster Presbyterian website</a> <span class="ok">Checked Jan 2, 2027</span>` },
    { start: "2027-02-12", end: "2027-02-12", dow: "Fri", label: "Feb 12", time: "6:00-9:00 PM",
      html: `<strong>Night to Shine</strong><br>A free celebration for people with special needs, ages 14 and older, with dinner and dancing. The Hangar at First Baptist Spartanburg, 101 N Liberty St. Guests and volunteers both register ahead.<br><a href="https://fbs.churchcenter.com/registrations/events/3993841" target="_blank" rel="noopener">Night to Shine registration page</a> <span class="ok">Checked Jan 2, 2027</span>` }
  ]
};
