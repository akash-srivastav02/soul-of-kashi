'use client'

// The evening Ganga Aarti at Dashashwamedh Ghat follows sunset: about 6:00 PM
// in winter (October–March) and about 7:00 PM in summer (April–September).
// Computed from the visitor's current month so the time stays right all year.
export default function AartiTime() {
  const month = new Date().getMonth() // 0 = January
  const winter = month >= 9 || month <= 2
  return <>{winter ? 'about 6:00 PM' : 'about 7:00 PM'}</>
}
