(() => {
  const kn = {
    'Home': 'ಮುಖಪುಟ', 'About': 'ನಮ್ಮ ಬಗ್ಗೆ', 'About Us': 'ನಮ್ಮ ಬಗ್ಗೆ', 'Services': 'ಸೇವೆಗಳು', 'Our services': 'ನಮ್ಮ ಸೇವೆಗಳು',
    'Nutrition': 'ಪೌಷ್ಟಿಕತೆ', 'Learning': 'ಕಲಿಕೆ', 'Parents': 'ಪೋಷಕರು', 'Community': 'ಸಮುದಾಯ', 'Business Model': 'ವ್ಯವಹಾರ ಮಾದರಿ',
    'Contact': 'ಸಂಪರ್ಕ', 'My dashboard': 'ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್', 'Login': 'ಲಾಗಿನ್', 'Register': 'ನೋಂದಣಿ', 'Overview': 'ಅವಲೋಕನ',
    'Centres': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು', 'Users': 'ಬಳಕೆದಾರರು', 'Children': 'ಮಕ್ಕಳು', 'Inventory': 'ದಾಸ್ತಾನು', 'Stock Requests': 'ಸಾಮಗ್ರಿ ಬೇಡಿಕೆಗಳು',
    'Announcements': 'ಸೂಚನೆಗಳು', 'Events': 'ಕಾರ್ಯಕ್ರಮಗಳು', 'Volunteers': 'ಸ್ವಯಂಸೇವಕರು', 'Donations': 'ದೇಣಿಗೆಗಳು', 'Proposals': 'ಪ್ರಸ್ತಾವನೆಗಳು',
    'Reports': 'ವರದಿಗಳು', 'Settings': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳು', 'Audit Logs': 'ಚಟುವಟಿಕೆ ದಾಖಲೆಗಳು', 'Attendance': 'ಹಾಜರಾತಿ', 'Food Menus': 'ಆಹಾರ ಮೆನುಗಳು',
    'Food Distribution': 'ಆಹಾರ ವಿತರಣೆ', 'Growth': 'ಬೆಳವಣಿಗೆ', 'Parent Queries': 'ಪೋಷಕರ ಪ್ರಶ್ನೆಗಳು', 'Meetings & Events': 'ಸಭೆಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು',
    'My Children': 'ನನ್ನ ಮಕ್ಕಳು', 'My Requests': 'ನನ್ನ ಮನವಿಗಳು', 'New Request': 'ಹೊಸ ಮನವಿ', 'Notifications': 'ಅಧಿಸೂಚನೆಗಳು',
    'Volunteer': 'ಸ್ವಯಂಸೇವೆ', 'Events & Initiatives': 'ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಉಪಕ್ರಮಗಳು', 'Donate': 'ದೇಣಿಗೆ ನೀಡಿ', 'My Donations': 'ನನ್ನ ದೇಣಿಗೆಗಳು',
    'Participation': 'ಭಾಗವಹಿಸುವಿಕೆ', 'Partnership Proposal': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ', 'Menu': 'ಮೆನು', 'Change password': 'ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ',
    'Logout': 'ಲಾಗ್‌ಔಟ್', 'Anganwadi Management & Parent Support Portal': 'ಅಂಗನವಾಡಿ ನಿರ್ವಹಣೆ ಮತ್ತು ಪೋಷಕರ ಬೆಂಬಲ ಪೋರ್ಟಲ್',
    'Independent project. Not affiliated with any government body.': 'ಇದು ಸ್ವತಂತ್ರ ಯೋಜನೆ. ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ.',
    'All demo data is fictional.': 'ಡೆಮೋದಲ್ಲಿನ ಎಲ್ಲ ಮಾಹಿತಿಯೂ ಕಾಲ್ಪನಿಕವಾಗಿದೆ.', 'Demo logins': 'ಡೆಮೋ ಲಾಗಿನ್ ವಿವರಗಳು',
    '-- choose --': '-- ಆಯ್ಕೆಮಾಡಿ --', 'Cancel': 'ರದ್ದುಮಾಡಿ', 'Search...': 'ಹುಡುಕಿ...', 'Apply': 'ಅನ್ವಯಿಸಿ', 'Reset': 'ಮರುಹೊಂದಿಸಿ',
    'Nothing to show yet.': 'ತೋರಿಸಲು ಯಾವುದೇ ಮಾಹಿತಿ ಇಲ್ಲ.', 'all': 'ಎಲ್ಲಾ', 'Back': 'ಹಿಂದಕ್ಕೆ', 'Save': 'ಉಳಿಸಿ', 'Update': 'ನವೀಕರಿಸಿ',
    'Go': 'ಹೋಗಿ', 'Open profile': 'ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ', 'Download': 'ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ',
    'active': 'ಸಕ್ರಿಯ', 'Active': 'ಸಕ್ರಿಯ', 'inactive': 'ನಿಷ್ಕ್ರಿಯ', 'Inactive': 'ನಿಷ್ಕ್ರಿಯ', 'approved': 'ಅನುಮೋದಿಸಲಾಗಿದೆ',
    'present': 'ಹಾಜರಿದ್ದಾರೆ', 'Present': 'ಹಾಜರಿದ್ದಾರೆ', 'absent': 'ಗೈರುಹಾಜರು', 'Absent': 'ಗೈರುಹಾಜರು', 'answered': 'ಉತ್ತರಿಸಲಾಗಿದೆ',
    'received': 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ', 'Completed': 'ಪೂರ್ಣಗೊಂಡಿದೆ', 'Registered': 'ನೋಂದಾಯಿಸಲಾಗಿದೆ', 'rejected': 'ತಿರಸ್ಕರಿಸಲಾಗಿದೆ',
    'pending': 'ಬಾಕಿಯಿದೆ', 'Pending': 'ಬಾಕಿಯಿದೆ', 'open': 'ತೆರೆದಿದೆ', 'new': 'ಹೊಸದು', 'read': 'ಓದಲಾಗಿದೆ', 'Low': 'ಕಡಿಮೆ', 'LOW': 'ಕಡಿಮೆ',
    'OK': 'ಸರಿ', 'graduated': 'ಶಿಕ್ಷಣ ಪೂರ್ಣಗೊಳಿಸಿದೆ', 'transferred': 'ವರ್ಗಾಯಿಸಲಾಗಿದೆ', 'ended': 'ಮುಕ್ತಾಯಗೊಂಡಿದೆ',
    'Date': 'ದಿನಾಂಕ', 'From': 'ಇಂದ', 'To': 'ವರೆಗೆ', 'Centre': 'ಕೇಂದ್ರ', 'All centres': 'ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು', 'Name': 'ಹೆಸರು',
    'Child name': 'ಮಗುವಿನ ಹೆಸರು', 'Child': 'ಮಗು', 'Child ID': 'ಮಗುವಿನ ಗುರುತು ಸಂಖ್ಯೆ', 'Date of birth': 'ಜನ್ಮ ದಿನಾಂಕ', 'Gender': 'ಲಿಂಗ',
    'Address': 'ವಿಳಾಸ', 'Centre name': 'ಕೇಂದ್ರದ ಹೆಸರು', 'Centre ID / code': 'ಕೇಂದ್ರದ ಗುರುತು ಸಂಖ್ಯೆ / ಕೋಡ್', 'Location / ward': 'ಸ್ಥಳ / ವಾರ್ಡ್',
    'Contact': 'ಸಂಪರ್ಕ', 'Phone': 'ದೂರವಾಣಿ ಸಂಖ್ಯೆ', 'Email': 'ಇಮೇಲ್', 'Username': 'ಬಳಕೆದಾರ ಹೆಸರು', 'Password': 'ಪಾಸ್‌ವರ್ಡ್',
    'Current password': 'ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್', 'New password': 'ಹೊಸ ಪಾಸ್‌ವರ್ಡ್', 'Role': 'ಪಾತ್ರ', 'Status': 'ಸ್ಥಿತಿ', 'Category': 'ವರ್ಗ',
    'Title': 'ಶೀರ್ಷಿಕೆ', 'Details': 'ವಿವರಗಳು', 'Description': 'ವಿವರಣೆ', 'Message': 'ಸಂದೇಶ', 'Reason': 'ಕಾರಣ', 'Quantity': 'ಪ್ರಮಾಣ',
    'Unit': 'ಘಟಕ', 'Item': 'ಸಾಮಗ್ರಿ', 'Meal': 'ಊಟ', 'Type': 'ಪ್ರಕಾರ', 'Skills': 'ಕೌಶಲ್ಯಗಳು', 'Availability': 'ಲಭ್ಯತೆ',
    'Organisation': 'ಸಂಸ್ಥೆ', 'Guardian': 'ಪೋಷಕರು / ಪಾಲಕರು', 'Guardian contact': 'ಪೋಷಕರ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ', 'Emergency contact': 'ತುರ್ತು ಸಂಪರ್ಕ ಸಂಖ್ಯೆ',
    'Enrolled': 'ನೋಂದಣಿ', 'Enrolled on': 'ನೋಂದಣಿ ದಿನಾಂಕ', 'Centre ID': 'ಕೇಂದ್ರದ ಗುರುತು ಸಂಖ್ಯೆ', 'Worker': 'ಕಾರ್ಯಕರ್ತೆ', 'Parent': 'ಪೋಷಕರು',
    'By': 'ಯಾರಿಂದ', 'Applied': 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ದಿನಾಂಕ', 'Requested': 'ಕೋರಿದ ದಿನಾಂಕ', 'Qty': 'ಪ್ರಮಾಣ', 'Approve': 'ಅನುಮೋದಿಸಿ',
    'Reject': 'ತಿರಸ್ಕರಿಸಿ', 'Mark received': 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ ಎಂದು ಗುರುತಿಸಿ', 'Respond': 'ಪ್ರತ್ಯುತ್ತರಿಸಿ', 'View': 'ವೀಕ್ಷಿಸಿ', 'Edit': 'ತಿದ್ದುಪಡಿ ಮಾಡಿ',
    'Toggle': 'ಸ್ಥಿತಿ ಬದಲಿಸಿ', 'Activity': 'ಚಟುವಟಿಕೆ', 'Reset password': 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸಿ', 'Male': 'ಗಂಡು', 'Female': 'ಹೆಣ್ಣು', 'Other': 'ಇತರೆ',
    'Active': 'ಸಕ್ರಿಯ', 'Inactive': 'ನಿಷ್ಕ್ರಿಯ', 'Pending': 'ಬಾಕಿಯಿದೆ', 'Full name': 'ಪೂರ್ಣ ಹೆಸರು', 'Temporary password': 'ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್',
    'Support email': 'ಬೆಂಬಲ ಇಮೇಲ್', 'Platform name': 'ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಹೆಸರು', 'Operating hours': 'ಕಾರ್ಯನಿರ್ವಹಣೆಯ ಸಮಯ',
    'Minimum stock level': 'ಕನಿಷ್ಠ ದಾಸ್ತಾನು ಮಟ್ಟ', 'Quantity available': 'ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣ', 'Quantity distributed': 'ವಿತರಿಸಿದ ಪ್ರಮಾಣ',
    'Children served': 'ಸೇವೆಯಾದ ಮಕ್ಕಳು', 'Height': 'ಎತ್ತರ', 'Height (cm)': 'ಎತ್ತರ (ಸೆಂ.ಮೀ.)', 'Weight': 'ತೂಕ', 'Weight (kg)': 'ತೂಕ (ಕೆ.ಜಿ.)',
    'Change': 'ಬದಲಾವಣೆ', 'Remarks': 'ಟಿಪ್ಪಣಿಗಳು', 'Follow-up flag': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ ಸೂಚನೆ', 'Month': 'ತಿಂಗಳು', 'Year': 'ವರ್ಷ',
    'Level': 'ಮಟ್ಟ', 'Available': 'ಲಭ್ಯವಿದೆ', 'In stock': 'ದಾಸ್ತಾನಿನಲ್ಲಿ', 'Minimum': 'ಕನಿಷ್ಠ', 'Received': 'ಸ್ವೀಕರಿಸಲಾಗಿದೆ', 'Consumed': 'ಬಳಕೆಯಾಗಿದೆ',
    'Attendance %': 'ಹಾಜರಾತಿ %', 'Period': 'ಅವಧಿ', 'Food item': 'ಆಹಾರ ಪದಾರ್ಥ', 'Distributed': 'ವಿತರಿಸಲಾಗಿದೆ',
    'Follow-up flag (screening only)': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ (ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆ ಮಾತ್ರ)', 'Worksheet': 'ಅಭ್ಯಾಸ ಹಾಳೆ', 'Volunteer': 'ಸ್ವಯಂಸೇವಕ',
    'Events joined': 'ಭಾಗವಹಿಸಿದ ಕಾರ್ಯಕ್ರಮಗಳು', 'Time (UTC)': 'ಸಮಯ (UTC)', 'Action': 'ಕ್ರಿಯೆ', 'Detail': 'ವಿವರ',
    'A secure, simple digital platform for Anganwadi centres: attendance, nutrition, growth monitoring, learning, inventory and parent communication in one place.': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳಿಗಾಗಿ ಸುರಕ್ಷಿತ ಮತ್ತು ಸರಳ ಡಿಜಿಟಲ್ ವೇದಿಕೆ: ಹಾಜರಾತಿ, ಪೌಷ್ಟಿಕತೆ, ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆ, ಕಲಿಕೆ, ದಾಸ್ತಾನು ಮತ್ತು ಪೋಷಕರ ಸಂಪರ್ಕ ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ.',
    'Our mission': 'ನಮ್ಮ ಧ್ಯೇಯ', 'Reduce paperwork so Anganwadi workers can spend more time with children, and keep families informed.': 'ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯರು ಮಕ್ಕಳೊಂದಿಗೆ ಹೆಚ್ಚು ಸಮಯ ಕಳೆಯಲು ದಾಖಲೆ ಕೆಲಸವನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ಕುಟುಂಬಗಳಿಗೆ ಅಗತ್ಯ ಮಾಹಿತಿ ತಲುಪಿಸುವುದು.',
    'Our vision': 'ನಮ್ಮ ದೃಷ್ಟಿಕೋನ', 'Every Anganwadi centre supported by simple, secure and affordable digital tools.': 'ಪ್ರತಿ ಅಂಗನವಾಡಿ ಕೇಂದ್ರಕ್ಕೂ ಸರಳ, ಸುರಕ್ಷಿತ ಮತ್ತು ಕೈಗೆಟುಕುವ ಡಿಜಿಟಲ್ ಸಾಧನಗಳ ಬೆಂಬಲ ಒದಗಿಸುವುದು.',
    'Key features': 'ಪ್ರಮುಖ ವೈಶಿಷ್ಟ್ಯಗಳು', 'Active centres': 'ಸಕ್ರಿಯ ಕೇಂದ್ರಗಳು', 'Enrolled children': 'ನೋಂದಾಯಿತ ಮಕ್ಕಳು', 'Registered children': 'ನೋಂದಾಯಿತ ಮಕ್ಕಳು',
    'Meals recorded': 'ದಾಖಲಾದ ಊಟಗಳು', 'Approved volunteers': 'ಅನುಮೋದಿತ ಸ್ವಯಂಸೇವಕರು', 'Live figures from the database (currently fictional demo data).': 'ಡೇಟಾಬೇಸ್‌ನ ಅಂಕಿಅಂಶಗಳು (ಪ್ರಸ್ತುತ ಕಾಲ್ಪನಿಕ ಡೆಮೋ ಮಾಹಿತಿ).',
    'Child management': 'ಮಕ್ಕಳ ನಿರ್ವಹಣೆ', 'Profiles, guardians, enrolment': 'ಪ್ರೊಫೈಲ್‌ಗಳು, ಪೋಷಕರು, ನೋಂದಣಿ', 'One-tap daily marking and reports': 'ಒಂದು ಸ್ಪರ್ಶದಲ್ಲಿ ದೈನಂದಿನ ಹಾಜರಾತಿ ಮತ್ತು ವರದಿಗಳು',
    'Menus and distribution tracking': 'ಮೆನು ಮತ್ತು ವಿತರಣೆ ದಾಖಲಾತಿ', 'Charts and follow-up flags': 'ಚಾರ್ಟ್‌ಗಳು ಮತ್ತು ಮುಂದಿನ ಪರಿಶೀಲನೆ ಸೂಚನೆಗಳು',
    'Activities and worksheets': 'ಚಟುವಟಿಕೆಗಳು ಮತ್ತು ಅಭ್ಯಾಸ ಹಾಳೆಗಳು', 'Private, child-specific updates': 'ಮಗುವಿಗೆ ಸಂಬಂಧಿಸಿದ ಖಾಸಗಿ ಮಾಹಿತಿಗಳು',
    'Stock, low alerts, requests': 'ದಾಸ್ತಾನು, ಕಡಿಮೆ ಪ್ರಮಾಣದ ಎಚ್ಚರಿಕೆಗಳು, ಬೇಡಿಕೆಗಳು', 'Privacy first': 'ಗೌಪ್ಯತೆಗೆ ಆದ್ಯತೆ',
    'Strict parent-child data isolation': 'ಪೋಷಕರ ಮಾಹಿತಿಯನ್ನು ಅವರ ಮಕ್ಕಳ ವಿವರಗಳಿಗೆ ಮಾತ್ರ ಸೀಮಿತಗೊಳಿಸಲಾಗಿದೆ', 'Why Sakhi And Balangan?': 'ಸಖಿ ಅಂಡ್ ಬಾಲಂಗನ್ ಏಕೆ?',
    'Saves time, reduces paperwork, improves records, and supports community participation, while essential child-welfare information stays free for families.': 'ಸಮಯ ಉಳಿಸಿ, ದಾಖಲೆ ಕೆಲಸ ಕಡಿಮೆ ಮಾಡಿ, ಮಾಹಿತಿಯನ್ನು ಉತ್ತಮಗೊಳಿಸಿ, ಸಮುದಾಯದ ಭಾಗವಹಿಸುವಿಕೆಗೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ. ಮಕ್ಕಳ ಕಲ್ಯಾಣದ ಅಗತ್ಯ ಮಾಹಿತಿ ಕುಟುಂಬಗಳಿಗೆ ಉಚಿತ.',
    'Join as community member': 'ಸಮುದಾಯದ ಸದಸ್ಯರಾಗಿ ಸೇರಿ', 'About Us': 'ನಮ್ಮ ಬಗ್ಗೆ', 'What do Anganwadis do?': 'ಅಂಗನವಾಡಿಗಳು ಏನು ಮಾಡುತ್ತವೆ?',
    'Purpose of this platform': 'ಈ ವೇದಿಕೆಯ ಉದ್ದೇಶ', 'Problems we address': 'ನಾವು ಪರಿಹರಿಸುವ ಸಮಸ್ಯೆಗಳು',
    'Paper registers that are slow to maintain and easy to lose': 'ನಿರ್ವಹಿಸಲು ಹೆಚ್ಚು ಸಮಯ ಬೇಕಾಗುವ ಮತ್ತು ಕಳೆದುಹೋಗುವ ಸಾಧ್ಯತೆಯಿರುವ ಕಾಗದದ ದಾಖಲೆಗಳು',
    'Hard-to-monitor attendance and food distribution': 'ಹಾಜರಾತಿ ಮತ್ತು ಆಹಾರ ವಿತರಣೆಯ ಮೇಲ್ವಿಚಾರಣೆಯ ತೊಂದರೆ', 'Limited communication with parents': 'ಪೋಷಕರೊಂದಿಗೆ ಸೀಮಿತ ಸಂಪರ್ಕ',
    'Inventory shortages found too late': 'ದಾಸ್ತಾನು ಕೊರತೆ ತಡವಾಗಿ ತಿಳಿಯುವುದು', 'Time-consuming monthly reports': 'ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುವ ಮಾಸಿಕ ವರದಿಗಳು',
    'Important': 'ಮುಖ್ಯ ಸೂಚನೆ', 'Contact Us': 'ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ', 'Send message': 'ಸಂದೇಶ ಕಳುಹಿಸಿ', 'Your name': 'ನಿಮ್ಮ ಹೆಸರು',
    'Demo centres': 'ಡೆಮೋ ಕೇಂದ್ರಗಳು', 'Forgot password?': 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?', 'Community registration': 'ಸಮುದಾಯ ಸದಸ್ಯರ ನೋಂದಣಿ',
    'Community Member Registration': 'ಸಮುದಾಯ ಸದಸ್ಯರ ನೋಂದಣಿ', 'Create account': 'ಖಾತೆ ರಚಿಸಿ', 'Username': 'ಬಳಕೆದಾರ ಹೆಸರು',
    'Administrator overview': 'ನಿರ್ವಾಹಕರ ಅವಲೋಕನ', 'Workers': 'ಕಾರ್ಯಕರ್ತೆಯರು', 'Parents': 'ಪೋಷಕರು', 'Community members': 'ಸಮುದಾಯದ ಸದಸ್ಯರು',
    'Present today': 'ಇಂದು ಹಾಜರಿರುವವರು', 'Overall attendance': 'ಒಟ್ಟು ಹಾಜರಾತಿ', 'Meals served (30 days)': 'ವಿತರಿಸಿದ ಊಟಗಳು (30 ದಿನಗಳು)',
    'pending stock requests': 'ಬಾಕಿ ಇರುವ ದಾಸ್ತಾನು ಬೇಡಿಕೆಗಳು', 'centres with low inventory': 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಇರುವ ಕೇಂದ್ರಗಳು',
    'volunteer / donation approvals': 'ಸ್ವಯಂಸೇವಕ / ದೇಣಿಗೆ ಅನುಮೋದನೆಗಳು', 'Attendance, last 7 recorded days': 'ಕಳೆದ 7 ದಾಖಲಾದ ದಿನಗಳ ಹಾಜರಾತಿ',
    'Children per centre': 'ಪ್ರತಿ ಕೇಂದ್ರದ ಮಕ್ಕಳ ಸಂಖ್ಯೆ', 'Nutrition served (30 days)': 'ವಿತರಿಸಿದ ಪೌಷ್ಟಿಕ ಆಹಾರ (30 ದಿನಗಳು)',
    'Low-stock items': 'ಕಡಿಮೆ ದಾಸ್ತಾನಿನ ಸಾಮಗ್ರಿಗಳು', 'All stock levels are fine.': 'ಎಲ್ಲಾ ಸಾಮಗ್ರಿಗಳ ದಾಸ್ತಾನು ಸಮರ್ಪಕವಾಗಿದೆ.',
    'Recent platform activity': 'ಇತ್ತೀಚಿನ ವೇದಿಕೆ ಚಟುವಟಿಕೆಗಳು', 'No activity yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಚಟುವಟಿಕೆ ಇಲ್ಲ.', 'Not marked': 'ಗುರುತಿಸಿಲ್ಲ',
    'Not marked yet': 'ಇನ್ನೂ ಗುರುತಿಸಿಲ್ಲ', 'Mark attendance': 'ಹಾಜರಾತಿ ಗುರುತಿಸಿ', 'Register child': 'ಮಗುವನ್ನು ನೋಂದಾಯಿಸಿ', 'Record food': 'ಆಹಾರ ದಾಖಲಿಸಿ',
    'Add measurement': 'ಅಳತೆ ದಾಖಲಿಸಿ', "Today's food menu": 'ಇಂದಿನ ಆಹಾರ ಮೆನು', 'No menu added today.': 'ಇಂದು ಯಾವುದೇ ಮೆನು ಸೇರಿಸಿಲ್ಲ.',
    'Upcoming activities': 'ಮುಂಬರುವ ಚಟುವಟಿಕೆಗಳು', 'None planned.': 'ಯಾವುದನ್ನೂ ಯೋಜಿಸಿಲ್ಲ.', 'Alerts': 'ಎಚ್ಚರಿಕೆಗಳು', 'Nothing urgent.': 'ತುರ್ತು ವಿಷಯಗಳಿಲ್ಲ.',
    'Recent announcements': 'ಇತ್ತೀಚಿನ ಸೂಚನೆಗಳು', 'None.': 'ಯಾವುದೂ ಇಲ್ಲ.', 'Volunteer status': 'ಸ್ವಯಂಸೇವಕ ಸ್ಥಿತಿ', 'My donations': 'ನನ್ನ ದೇಣಿಗೆಗಳು',
    'Events joined': 'ಭಾಗವಹಿಸಿದ ಕಾರ್ಯಕ್ರಮಗಳು', 'Community donations approved': 'ಅನುಮೋದಿತ ಸಮುದಾಯ ದೇಣಿಗೆಗಳು', 'Not applied': 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿಲ್ಲ',
    'Apply to volunteer': 'ಸ್ವಯಂಸೇವಕರಾಗಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Partnership proposal': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ', 'Upcoming events & initiatives': 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಉಪಕ್ರಮಗಳು',
    'No upcoming events.': 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ.', 'All events': 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು', 'Latest growth': 'ಇತ್ತೀಚಿನ ಬೆಳವಣಿಗೆ ದಾಖಲಾತಿ',
    'The centre may discuss follow-up with you. This is not a diagnosis.': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ ಕುರಿತು ಕೇಂದ್ರವು ನಿಮ್ಮೊಂದಿಗೆ ಚರ್ಚಿಸಬಹುದು. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    'No measurements yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಅಳತೆ ದಾಖಲಿಸಿಲ್ಲ.', 'No menu posted today.': 'ಇಂದು ಯಾವುದೇ ಮೆನು ಪ್ರಕಟಿಸಿಲ್ಲ.',
    'Upcoming parent meetings': 'ಮುಂಬರುವ ಪೋಷಕರ ಸಭೆಗಳು', 'None scheduled.': 'ಯಾವುದನ್ನೂ ನಿಗದಿಪಡಿಸಿಲ್ಲ.', 'Recent learning activities': 'ಇತ್ತೀಚಿನ ಕಲಿಕಾ ಚಟುವಟಿಕೆಗಳು',
    'done': 'ಪೂರ್ಣವಾಗಿದೆ', 'None yet.': 'ಇನ್ನೂ ಯಾವುದೂ ಇಲ್ಲ.', 'No notifications.': 'ಯಾವುದೇ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ.', 'See all': 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ',
    'Daily menus': 'ದೈನಂದಿನ ಮೆನುಗಳು', 'No daily menu posted.': 'ದೈನಂದಿನ ಮೆನು ಪ್ರಕಟಿಸಿಲ್ಲ.', 'Weekly menu': 'ವಾರದ ಮೆನು',
    'No weekly menu posted.': 'ವಾರದ ಮೆನು ಪ್ರಕಟಿಸಿಲ್ಲ.', 'Recent food distribution at the centre': 'ಕೇಂದ್ರದಲ್ಲಿ ಇತ್ತೀಚಿನ ಆಹಾರ ವಿತರಣೆ', 'No updates.': 'ಯಾವುದೇ ಹೊಸ ಮಾಹಿತಿ ಇಲ್ಲ.',
    'Nutrition awareness': 'ಪೌಷ್ಟಿಕತೆ ಜಾಗೃತಿ', 'Offer a mix of grains, pulses, vegetables and fruit every day.': 'ಪ್ರತಿದಿನ ಧಾನ್ಯ, ಬೇಳೆಕಾಳು, ತರಕಾರಿ ಮತ್ತು ಹಣ್ಣುಗಳನ್ನು ಸೇರಿಸಿದ ಆಹಾರ ನೀಡಿ.',
    'Wash hands before meals; use clean drinking water.': 'ಊಟಕ್ಕೂ ಮೊದಲು ಕೈ ತೊಳೆಯಿರಿ; ಶುದ್ಧ ಕುಡಿಯುವ ನೀರು ಬಳಸಿ.', 'Limit sugary packaged snacks.': 'ಸಕ್ಕರೆ ಹೆಚ್ಚಿರುವ ಪ್ಯಾಕ್ ಮಾಡಿದ ತಿಂಡಿಗಳನ್ನು ಮಿತಿಗೊಳಿಸಿ.',
    'Seasonal local foods are affordable and nutritious.': 'ಸ್ಥಳೀಯ ಋತುಮಾನದ ಆಹಾರಗಳು ಕೈಗೆಟುಕುವ ಮತ್ತು ಪೌಷ್ಟಿಕವಾಗಿವೆ.', 'Attendance history': 'ಹಾಜರಾತಿ ಇತಿಹಾಸ',
    'Monthly attendance summary': 'ಮಾಸಿಕ ಹಾಜರಾತಿ ಸಾರಾಂಶ', 'History': 'ಇತಿಹಾಸ', 'All present': 'ಎಲ್ಲರೂ ಹಾಜರು', 'All absent': 'ಎಲ್ಲರೂ ಗೈರುಹಾಜರು',
    'Save attendance': 'ಹಾಜರಾತಿ ಉಳಿಸಿ', 'No active children registered yet.': 'ಇನ್ನೂ ಸಕ್ರಿಯ ಮಕ್ಕಳನ್ನು ನೋಂದಾಯಿಸಿಲ್ಲ.',
    'This date is older than 7 days. Changes need administrator authorisation. Showing read-only.': 'ಈ ದಿನಾಂಕ 7 ದಿನಗಳಿಗಿಂತ ಹಳೆಯದು. ಬದಲಾವಣೆಗೆ ನಿರ್ವಾಹಕರ ಅನುಮತಿ ಅಗತ್ಯ. ಓದಲು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ.',
    'Attendance saved.': 'ಹಾಜರಾತಿ ಉಳಿಸಲಾಗಿದೆ.', 'Record completion': 'ಪೂರ್ಣಗೊಳಿಸಿದುದನ್ನು ದಾಖಲಿಸಿ', 'Completion recorded.': 'ಪೂರ್ಣಗೊಳಿಸಿದ ವಿವರ ದಾಖಲಿಸಲಾಗಿದೆ.',
    'Children': 'ಮಕ್ಕಳು', '+ Register child': '+ ಮಗುವನ್ನು ನೋಂದಾಯಿಸಿ', 'Child registered.': 'ಮಗುವಿನ ನೋಂದಣಿ ಪೂರ್ಣಗೊಂಡಿದೆ.', 'Child updated.': 'ಮಗುವಿನ ವಿವರ ನವೀಕರಿಸಲಾಗಿದೆ.',
    'Food menus (history)': 'ಆಹಾರ ಮೆನುಗಳು (ಇತಿಹಾಸ)', '+ Add menu': '+ ಮೆನು ಸೇರಿಸಿ', 'Menu type': 'ಮೆನು ಪ್ರಕಾರ', 'Daily menu': 'ದೈನಂದಿನ ಮೆನು',
    'Weekly menu (date = week start)': 'ವಾರದ ಮೆನು (ದಿನಾಂಕ = ವಾರದ ಆರಂಭ)', 'Breakfast': 'ಉಪಾಹಾರ', 'Morning snack': 'ಬೆಳಗಿನ ತಿಂಡಿ', 'Hot cooked meal': 'ಬಿಸಿಯಾಗಿ ತಯಾರಿಸಿದ ಊಟ',
    'Take-home ration': 'ಮನೆಗೆ ಕೊಂಡೊಯ್ಯುವ ಪಡಿತರ', 'Weekly plan': 'ವಾರದ ಯೋಜನೆ', 'Add food menu': 'ಆಹಾರ ಮೆನು ಸೇರಿಸಿ',
    'Menu saved. Parents can see it on their dashboard.': 'ಮೆನು ಉಳಿಸಲಾಗಿದೆ. ಪೋಷಕರು ತಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಇದನ್ನು ನೋಡಬಹುದು.',
    'Food distribution history': 'ಆಹಾರ ವಿತರಣೆ ಇತಿಹಾಸ', '+ Record distribution': '+ ವಿತರಣೆಯನ್ನು ದಾಖಲಿಸಿ', 'Record food distribution': 'ಆಹಾರ ವಿತರಣೆಯನ್ನು ದಾಖಲಿಸಿ',
    'Food distribution recorded.': 'ಆಹಾರ ವಿತರಣೆ ದಾಖಲಿಸಲಾಗಿದೆ.', 'Growth monitoring': 'ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆ', '+ Add measurement': '+ ಅಳತೆ ದಾಖಲಿಸಿ',
    'Measurement saved.': 'ಅಳತೆ ದಾಖಲಿಸಲಾಗಿದೆ.', 'Learning activities': 'ಕಲಿಕಾ ಚಟುವಟಿಕೆಗಳು', 'Record completion': 'ಪೂರ್ಣಗೊಳಿಸಿದುದನ್ನು ದಾಖಲಿಸಿ',
    '+ Add activity': '+ ಚಟುವಟಿಕೆ ಸೇರಿಸಿ', 'Activity added.': 'ಚಟುವಟಿಕೆ ಸೇರಿಸಲಾಗಿದೆ.', '+ New item': '+ ಹೊಸ ಸಾಮಗ್ರಿ', 'Stock in / out': 'ದಾಸ್ತಾನು ಒಳಗೆ / ಹೊರಗೆ',
    'Transactions': 'ವಹಿವಾಟುಗಳು', 'Record stock in / out': 'ದಾಸ್ತಾನು ಒಳಗೆ / ಹೊರಗೆ ದಾಖಲಿಸಿ', 'Stock received': 'ದಾಸ್ತಾನು ಸ್ವೀಕರಿಸಲಾಗಿದೆ',
    'Stock consumed': 'ದಾಸ್ತಾನು ಬಳಕೆಯಾಗಿದೆ', 'Stock transactions': 'ದಾಸ್ತಾನು ವಹಿವಾಟುಗಳು', 'Stock updated. Remaining stock recalculated.': 'ದಾಸ್ತಾನು ನವೀಕರಿಸಲಾಗಿದೆ. ಉಳಿದ ಪ್ರಮಾಣವನ್ನು ಮರು ಲೆಕ್ಕಹಾಕಲಾಗಿದೆ.',
    'My stock requests': 'ನನ್ನ ದಾಸ್ತಾನು ಬೇಡಿಕೆಗಳು', '+ New request': '+ ಹೊಸ ಮನವಿ', 'Item needed': 'ಅಗತ್ಯವಿರುವ ಸಾಮಗ್ರಿ',
    'Request sent to the administrator.': 'ಬೇಡಿಕೆಯನ್ನು ನಿರ್ವಾಹಕರಿಗೆ ಕಳುಹಿಸಲಾಗಿದೆ.', 'New stock request': 'ಹೊಸ ದಾಸ್ತಾನು ಬೇಡಿಕೆ',
    '+ Message parents': '+ ಪೋಷಕರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ', 'Message parents': 'ಪೋಷಕರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ', 'Message sent to parents of your centre.': 'ನಿಮ್ಮ ಕೇಂದ್ರದ ಪೋಷಕರಿಗೆ ಸಂದೇಶ ಕಳುಹಿಸಲಾಗಿದೆ.',
    'Parent queries & requests': 'ಪೋಷಕರ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಮನವಿಗಳು', 'Respond to parent': 'ಪೋಷಕರಿಗೆ ಪ್ರತ್ಯುತ್ತರಿಸಿ', 'Your request has a reply': 'ನಿಮ್ಮ ಮನವಿಗೆ ಪ್ರತ್ಯುತ್ತರ ಬಂದಿದೆ',
    'Reply sent.': 'ಪ್ರತ್ಯುತ್ತರ ಕಳುಹಿಸಲಾಗಿದೆ.', '+ Schedule meeting': '+ ಸಭೆ ನಿಗದಿಪಡಿಸಿ', 'Parent meeting': 'ಪೋಷಕರ ಸಭೆ', 'Centre event': 'ಕೇಂದ್ರದ ಕಾರ್ಯಕ್ರಮ',
    'Scheduled and parents notified.': 'ಕಾರ್ಯಕ್ರಮ ನಿಗದಿಪಡಿಸಲಾಗಿದೆ ಮತ್ತು ಪೋಷಕರಿಗೆ ತಿಳಿಸಲಾಗಿದೆ.', 'Growth history': 'ಬೆಳವಣಿಗೆ ಇತಿಹಾಸ',
    'Measurements are for information only and are not a medical diagnosis. Please talk to your Anganwadi worker or a doctor with any concern.': 'ಅಳತೆಗಳು ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ; ಇವು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಯಾವುದೇ ಕಾಳಜಿ ಇದ್ದರೆ ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'Download PDF': 'PDF ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ', 'No growth measurements recorded yet.': 'ಬೆಳವಣಿಗೆಯ ಅಳತೆಗಳನ್ನು ಇನ್ನೂ ದಾಖಲಿಸಿಲ್ಲ.',
    'My requests': 'ನನ್ನ ಮನವಿಗಳು', 'New request to the Anganwadi centre': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಕ್ಕೆ ಹೊಸ ಮನವಿ', 'Regarding child': 'ಮಗುವಿಗೆ ಸಂಬಂಧಿಸಿದಂತೆ',
    'Question': 'ಪ್ರಶ್ನೆ', 'Meeting request': 'ಸಭೆಯ ಮನವಿ', 'Suggestion': 'ಸಲಹೆ', 'Feedback': 'ಪ್ರತಿಕ್ರಿಯೆ', 'Your request has been sent to the centre.': 'ನಿಮ್ಮ ಮನವಿಯನ್ನು ಕೇಂದ್ರಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
    'No child is linked to your account yet. Please contact your Anganwadi worker.': 'ನಿಮ್ಮ ಖಾತೆಗೆ ಇನ್ನೂ ಯಾವುದೇ ಮಗುವನ್ನು ಜೋಡಿಸಿಲ್ಲ. ದಯವಿಟ್ಟು ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'No child is linked to your account yet. Please ask your Anganwadi worker to register and verify the link.': 'ನಿಮ್ಮ ಖಾತೆಗೆ ಇನ್ನೂ ಯಾವುದೇ ಮಗುವನ್ನು ಜೋಡಿಸಿಲ್ಲ. ಮಗುವನ್ನು ನೋಂದಾಯಿಸಿ ಸಂಬಂಧವನ್ನು ದೃಢೀಕರಿಸಲು ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'Mark all as read': 'ಎಲ್ಲವನ್ನೂ ಓದಿದವು ಎಂದು ಗುರುತಿಸಿ', 'No notifications yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ.', 'Age': 'ವಯಸ್ಸು',
    'Enrollment status': 'ನೋಂದಣಿ ಸ್ಥಿತಿ', 'Attendance (last 30 days)': 'ಹಾಜರಾತಿ (ಕಳೆದ 30 ದಿನಗಳು)', 'No attendance yet.': 'ಇನ್ನೂ ಹಾಜರಾತಿ ದಾಖಲಿಸಿಲ್ಲ.',
    'Guardians': 'ಪೋಷಕರು / ಪಾಲಕರು', 'verified': 'ದೃಢೀಕರಿಸಲಾಗಿದೆ', 'unverified': 'ದೃಢೀಕರಿಸಿಲ್ಲ', 'remove': 'ತೆಗೆದುಹಾಕಿ', 'No verified guardian linked.': 'ದೃಢೀಕರಿಸಿದ ಪೋಷಕರನ್ನು ಜೋಡಿಸಿಲ್ಲ.',
    'Enrollment / transfer history': 'ನೋಂದಣಿ / ವರ್ಗಾವಣೆ ಇತಿಹಾಸ', 'Administrator actions': 'ನಿರ್ವಾಹಕರ ಕಾರ್ಯಗಳು', 'Transfer to centre': 'ಕೇಂದ್ರಕ್ಕೆ ವರ್ಗಾಯಿಸಿ',
    'Transfer': 'ವರ್ಗಾಯಿಸಿ', 'Link verified guardian': 'ದೃಢೀಕೃತ ಪೋಷಕರನ್ನು ಜೋಡಿಸಿ', 'Link': 'ಜೋಡಿಸಿ', 'Remove this guardian link?': 'ಈ ಪೋಷಕರ ಜೋಡಣೆಯನ್ನು ತೆಗೆದುಹಾಕಬೇಕೇ?',
    'Transfer this child to another centre?': 'ಈ ಮಗುವನ್ನು ಬೇರೆ ಕೇಂದ್ರಕ್ಕೆ ವರ್ಗಾಯಿಸಬೇಕೇ?', 'My volunteer application': 'ನನ್ನ ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ',
    'Apply as a volunteer': 'ಸ್ವಯಂಸೇವಕರಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Application submitted. An administrator will review it.': 'ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. ನಿರ್ವಾಹಕರು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.',
    'Events & community initiatives': 'ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಮುದಾಯದ ಉಪಕ್ರಮಗಳು', 'Register to volunteer': 'ಸ್ವಯಂಸೇವಕರಾಗಿ ನೋಂದಾಯಿಸಿ',
    'Your volunteer application must be approved before you can register for activities.': 'ಚಟುವಟಿಕೆಗಳಿಗೆ ನೋಂದಾಯಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ ಅನುಮೋದನೆಯಾಗಿರಬೇಕು.',
    'You are registered. Thank you!': 'ನಿಮ್ಮ ನೋಂದಣಿ ಪೂರ್ಣಗೊಂಡಿದೆ. ಧನ್ಯವಾದಗಳು!', 'Donate / support a programme': 'ದೇಣಿಗೆ ನೀಡಿ / ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಬೆಂಬಲಿಸಿ',
    'Your donor details are visible only to you and the administrator.': 'ನಿಮ್ಮ ದೇಣಿಗೆ ವಿವರಗಳು ನಿಮಗೆ ಮತ್ತು ನಿರ್ವಾಹಕರಿಗೆ ಮಾತ್ರ ಕಾಣಿಸುತ್ತವೆ.',
    'Thank you! Your donation offer was submitted for approval.': 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ದೇಣಿಗೆ ಪ್ರಸ್ತಾವನೆಯನ್ನು ಅನುಮೋದನೆಗಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
    'New donation offered': 'ಹೊಸ ದೇಣಿಗೆ ಪ್ರಸ್ತಾಪಿಸಲಾಗಿದೆ', 'Submit a partnership proposal': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ ಸಲ್ಲಿಸಿ', 'My proposals': 'ನನ್ನ ಪ್ರಸ್ತಾವನೆಗಳು',
    'Proposal submitted.': 'ಪ್ರಸ್ತಾವನೆ ಸಲ್ಲಿಸಲಾಗಿದೆ.', 'New partnership proposal': 'ಹೊಸ ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ', 'New volunteer application': 'ಹೊಸ ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ',
    'A community member applied to volunteer.': 'ಸಮುದಾಯದ ಸದಸ್ಯರೊಬ್ಬರು ಸ್ವಯಂಸೇವಕರಾಗಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದಾರೆ.',
    'Attendance summary per child': 'ಪ್ರತಿ ಮಗುವಿನ ಹಾಜರಾತಿ ಸಾರಾಂಶ', 'Daily attendance': 'ದೈನಂದಿನ ಹಾಜರಾತಿ', 'Yearly attendance summary': 'ವಾರ್ಷಿಕ ಹಾಜರಾತಿ ಸಾರಾಂಶ',
    'Child enrollment': 'ಮಕ್ಕಳ ನೋಂದಣಿ', 'Nutrition distribution': 'ಪೌಷ್ಟಿಕ ಆಹಾರ ವಿತರಣೆ', 'Inventory / stock availability & consumption': 'ದಾಸ್ತಾನು / ಸಾಮಗ್ರಿಗಳ ಲಭ್ಯತೆ ಮತ್ತು ಬಳಕೆ',
    'Volunteer participation': 'ಸ್ವಯಂಸೇವಕರ ಭಾಗವಹಿಸುವಿಕೆ', 'No records for the selected filters': 'ಆಯ್ಕೆ ಮಾಡಿದ ಶೋಧಕಗಳಿಗೆ ದಾಖಲೆಗಳಿಲ್ಲ',
    'You do not have permission to view this page.': 'ಈ ಪುಟವನ್ನು ವೀಕ್ಷಿಸಲು ನಿಮಗೆ ಅನುಮತಿ ಇಲ್ಲ.', 'We could not find that page.': 'ಆ ಪುಟವನ್ನು ಕಂಡುಹಿಡಿಯಲಾಗಲಿಲ್ಲ.',
    'That file is too large (max 4 MB).': 'ಆ ಫೈಲ್ ತುಂಬಾ ದೊಡ್ಡದಾಗಿದೆ (ಗರಿಷ್ಠ 4 MB).', 'Bad request': 'ಅಮಾನ್ಯ ವಿನಂತಿ',
    'Invalid or missing CSRF token. Please refresh the page and try again.': 'CSRF ಟೋಕನ್ ಅಮಾನ್ಯವಾಗಿದೆ ಅಥವಾ ಲಭ್ಯವಿಲ್ಲ. ದಯವಿಟ್ಟು ಪುಟವನ್ನು ಮರುಲೋಡ್ ಮಾಡಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'No Anganwadi centre is assigned to your account. Please contact the administrator.': 'ನಿಮ್ಮ ಖಾತೆಗೆ ಅಂಗನವಾಡಿ ಕೇಂದ್ರವನ್ನು ನಿಯೋಜಿಸಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'Go home': 'ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ', 'Thank you! Your message has been received.': 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ಸಂದೇಶ ನಮಗೆ ತಲುಪಿದೆ.',
    'Centre status updated.': 'ಕೇಂದ್ರದ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ.', 'Centre added.': 'ಕೇಂದ್ರವನ್ನು ಸೇರಿಸಲಾಗಿದೆ.', 'Centre updated.': 'ಕೇಂದ್ರದ ವಿವರ ನವೀಕರಿಸಲಾಗಿದೆ.',
    'Account status updated.': 'ಖಾತೆಯ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ.', 'User updated.': 'ಬಳಕೆದಾರರ ವಿವರ ನವೀಕರಿಸಲಾಗಿದೆ.', 'Settings saved.': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ.',
    'Invalid action.': 'ಅಮಾನ್ಯ ಕ್ರಿಯೆ.', 'This item has already been decided.': 'ಈ ವಿಷಯದ ಕುರಿತು ಈಗಾಗಲೇ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ.',
    'Enrollment status updated.': 'ನೋಂದಣಿ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ.', 'Child transferred to the new centre.': 'ಮಗುವನ್ನು ಹೊಸ ಕೇಂದ್ರಕ್ಕೆ ವರ್ಗಾಯಿಸಲಾಗಿದೆ.',
    'Guardian linked and verified.': 'ಪೋಷಕರನ್ನು ಜೋಡಿಸಿ ದೃಢೀಕರಿಸಲಾಗಿದೆ.', 'Guardian link removed.': 'ಪೋಷಕರ ಜೋಡಣೆಯನ್ನು ತೆಗೆದುಹಾಕಲಾಗಿದೆ.',
    'Announcement published and notifications sent.': 'ಸೂಚನೆಯನ್ನು ಪ್ರಕಟಿಸಿ ಅಧಿಸೂಚನೆಗಳನ್ನು ಕಳುಹಿಸಲಾಗಿದೆ.', 'Event scheduled.': 'ಕಾರ್ಯಕ್ರಮವನ್ನು ನಿಗದಿಪಡಿಸಲಾಗಿದೆ.',
    'Current password is incorrect.': 'ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್ ತಪ್ಪಾಗಿದೆ.', 'Account created. Please log in.': 'ಖಾತೆ ರಚಿಸಲಾಗಿದೆ. ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಆಗಿ.',
    'Invalid date': 'ಅಮಾನ್ಯ ದಿನಾಂಕ', 'Invalid month': 'ಅಮಾನ್ಯ ತಿಂಗಳು', 'Attendance cannot be marked for a future date.': 'ಭವಿಷ್ಯದ ದಿನಾಂಕಕ್ಕೆ ಹಾಜರಾತಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    'Attendance older than 7 days can only be changed by an administrator.': '7 ದಿನಗಳಿಗಿಂತ ಹಳೆಯ ಹಾಜರಾತಿಯನ್ನು ನಿರ್ವಾಹಕರು ಮಾತ್ರ ಬದಲಾಯಿಸಬಹುದು.',
    'Password must be at least 8 characters with letters and digits.': 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 8 ಅಕ್ಷರಗಳಿರಬೇಕು ಮತ್ತು ಅಕ್ಷರ ಹಾಗೂ ಅಂಕಿಗಳನ್ನು ಹೊಂದಿರಬೇಕು.',
    'Enter a valid email address.': 'ಮಾನ್ಯ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.', 'Saved.': 'ಉಳಿಸಲಾಗಿದೆ.', 'is too long.': 'ತುಂಬಾ ಉದ್ದವಾಗಿದೆ.', 'is required.': 'ಕಡ್ಡಾಯವಾಗಿದೆ.',
    'must be a valid date.': 'ಮಾನ್ಯ ದಿನಾಂಕವಾಗಿರಬೇಕು.', 'must be a valid phone number.': 'ಮಾನ್ಯ ದೂರವಾಣಿ ಸಂಖ್ಯೆಯಾಗಿರಬೇಕು.', 'must be a number.': 'ಸಂಖ್ಯೆಯಾಗಿರಬೇಕು.',
    'Only PDF, PNG and JPG files are allowed.': 'PDF, PNG ಮತ್ತು JPG ಫೈಲ್‌ಗಳನ್ನು ಮಾತ್ರ ಅನುಮತಿಸಲಾಗಿದೆ.', 'File content does not match its extension.': 'ಫೈಲ್‌ನ ಒಳಗಿನ ವಿಷಯವು ಅದರ ವಿಸ್ತರಣೆಗೆ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ.',
    'That record already exists or refers to invalid data.': 'ಆ ದಾಖಲೆ ಈಗಾಗಲೇ ಇದೆ ಅಥವಾ ಅಮಾನ್ಯ ಮಾಹಿತಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ.', 'Username is already taken.': 'ಈ ಬಳಕೆದಾರ ಹೆಸರನ್ನು ಈಗಾಗಲೇ ಬಳಸಲಾಗಿದೆ.',
    'That username belongs to a non-parent account.': 'ಆ ಬಳಕೆದಾರ ಹೆಸರು ಪೋಷಕರಲ್ಲದ ಖಾತೆಗೆ ಸೇರಿದೆ.',
    'That parent is linked to a child at another centre. Ask the administrator to link them.': 'ಆ ಪೋಷಕರ ಖಾತೆ ಬೇರೆ ಕೇಂದ್ರದ ಮಗುವಿಗೆ ಜೋಡಿಸಲಾಗಿದೆ. ಜೋಡಿಸಲು ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'Set a password for the new parent account.': 'ಹೊಸ ಪೋಷಕರ ಖಾತೆಗೆ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ.', 'Please set a new password to continue.': 'ಮುಂದುವರಿಯಲು ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಹೊಂದಿಸಿ.',
    'Date of birth cannot be in the future.': 'ಜನ್ಮ ದಿನಾಂಕವು ಭವಿಷ್ಯದ ದಿನಾಂಕವಾಗಿರಬಾರದು.', 'Anganwadi enrolment is for children up to about 6 years old.': 'ಸುಮಾರು 6 ವರ್ಷದವರೆಗಿನ ಮಕ್ಕಳನ್ನು ಅಂಗನವಾಡಿಯಲ್ಲಿ ನೋಂದಾಯಿಸಬಹುದು.',
    'Measurement date cannot be in the future.': 'ಅಳತೆಯ ದಿನಾಂಕವು ಭವಿಷ್ಯದ ದಿನಾಂಕವಾಗಿರಬಾರದು.', 'Distributed quantity cannot exceed the quantity available.': 'ವಿತರಿಸಿದ ಪ್ರಮಾಣವು ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣಕ್ಕಿಂತ ಹೆಚ್ಚಿರಬಾರದು.',
    'Children served cannot exceed the number of enrolled children.': 'ಸೇವೆಯಾದ ಮಕ್ಕಳ ಸಂಖ್ಯೆ ನೋಂದಾಯಿತ ಮಕ್ಕಳನ್ನು ಮೀರಬಾರದು.', 'Unknown item.': 'ತಿಳಿಯದ ಸಾಮಗ್ರಿ.',
    'Please assign a centre to the worker.': 'ಕಾರ್ಯಕರ್ತೆಗೆ ಒಂದು ಕೇಂದ್ರವನ್ನು ನಿಯೋಜಿಸಿ.', 'You cannot deactivate your own account.': 'ನಿಮ್ಮ ಸ್ವಂತ ಖಾತೆಯನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    'Change this centre\'s active status?': 'ಈ ಕೇಂದ್ರದ ಸಕ್ರಿಯ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಬೇಕೇ?', 'Change this account\'s status?': 'ಈ ಖಾತೆಯ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಬೇಕೇ?',
    'Generate a new temporary password?': 'ಹೊಸ ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಬೇಕೇ?', 'Reject this request?': 'ಈ ಬೇಡಿಕೆಯನ್ನು ತಿರಸ್ಕರಿಸಬೇಕೇ?', 'Reject this item?': 'ಈ ಸಾಮಗ್ರಿಯನ್ನು ತಿರಸ್ಕರಿಸಬೇಕೇ?',
    'A community member applied to volunteer.': 'ಸಮುದಾಯದ ಸದಸ್ಯರೊಬ್ಬರು ಸ್ವಯಂಸೇವಕರಾಗಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದಾರೆ.',
    'Why balanced nutrition matters': 'ಸಮತೋಲಿತ ಪೌಷ್ಟಿಕ ಆಹಾರ ಏಕೆ ಮುಖ್ಯ', 'Locally available nutritious foods': 'ಸ್ಥಳೀಯವಾಗಿ ಲಭ್ಯವಿರುವ ಪೌಷ್ಟಿಕ ಆಹಾರಗಳು',
    'Millets (ragi, jowar, bajra)': 'ಸಿರಿಧಾನ್ಯಗಳು (ರಾಗಿ, ಜೋಳ, ಸಜ್ಜೆ)', 'Lentils, chickpeas and groundnuts': 'ಬೇಳೆಕಾಳುಗಳು, ಕಡಲೆ ಮತ್ತು ಶೇಂಗಾ',
    'Seasonal vegetables and leafy greens': 'ಋತುಮಾನದ ತರಕಾರಿಗಳು ಮತ್ತು ಸೊಪ್ಪುಗಳು', 'Healthy food habits': 'ಆರೋಗ್ಯಕರ ಆಹಾರ ಪದ್ಧತಿಗಳು',
    'Wash hands before eating': 'ಊಟಕ್ಕೂ ಮೊದಲು ಕೈ ತೊಳೆಯಿರಿ', 'Offer small, frequent, colourful meals': 'ಸ್ವಲ್ಪ ಪ್ರಮಾಣದಲ್ಲಿ, ಆಗಾಗ್ಗೆ, ಬಣ್ಣಬಣ್ಣದ ಆಹಾರ ನೀಡಿ',
    'Limit sugary and packaged snacks': 'ಸಕ್ಕರೆ ಹೆಚ್ಚಿರುವ ಮತ್ತು ಪ್ಯಾಕ್ ಮಾಡಿದ ತಿಂಡಿಗಳನ್ನು ಮಿತಿಗೊಳಿಸಿ', 'Encourage clean drinking water': 'ಶುದ್ಧ ಕುಡಿಯುವ ನೀರನ್ನು ಕುಡಿಯಲು ಪ್ರೋತ್ಸಾಹಿಸಿ',
    'Hygiene awareness': 'ಸ್ವಚ್ಛತೆ ಜಾಗೃತಿ', 'Hand washing with soap at key times': 'ಮುಖ್ಯ ಸಂದರ್ಭಗಳಲ್ಲಿ ಸಾಬೂನಿನಿಂದ ಕೈ ತೊಳೆಯಿರಿ',
    'Clean toilets and play areas': 'ಶೌಚಾಲಯ ಮತ್ತು ಆಟದ ಸ್ಥಳಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ', 'Keep nails short and clothes clean': 'ಉಗುರುಗಳನ್ನು ಚಿಕ್ಕದಾಗಿ ಕತ್ತರಿಸಿ, ಬಟ್ಟೆಗಳನ್ನು ಸ್ವಚ್ಛವಾಗಿಡಿ',
    'Safe food storage and covered water': 'ಆಹಾರವನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಸಂಗ್ರಹಿಸಿ, ಕುಡಿಯುವ ನೀರನ್ನು ಮುಚ್ಚಿಡಿ', 'Sample weekly menu (fictional example)': 'ಮಾದರಿ ವಾರದ ಮೆನು (ಕಾಲ್ಪನಿಕ ಉದಾಹರಣೆ)',
    'Alphabet activities': 'ಅಕ್ಷರ ಚಟುವಟಿಕೆಗಳು', 'Counting games': 'ಎಣಿಕೆಯ ಆಟಗಳು', 'Drawing': 'ಚಿತ್ರಕಲೆ', 'Storytelling': 'ಕಥೆ ಹೇಳುವುದು',
    'Colour recognition': 'ಬಣ್ಣಗಳ ಗುರುತಿಸುವಿಕೆ', 'Rhymes': 'ಪದ್ಯಗಳು', 'Worksheets': 'ಅಭ್ಯಾಸ ಹಾಳೆಗಳು', 'Nutrition tips': 'ಪೌಷ್ಟಿಕ ಆಹಾರದ ಸಲಹೆಗಳು',
    'Hygiene tips': 'ಸ್ವಚ್ಛತೆಯ ಸಲಹೆಗಳು', 'Activities at home': 'ಮನೆಯಲ್ಲಿನ ಚಟುವಟಿಕೆಗಳು', 'Child development awareness': 'ಮಕ್ಕಳ ಬೆಳವಣಿಗೆ ಜಾಗೃತಿ',
    'Entrepreneurship & Business Model': 'ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ವ್ಯವಹಾರ ಮಾದರಿ', 'Problem': 'ಸಮಸ್ಯೆ', 'Solution & value proposition': 'ಪರಿಹಾರ ಮತ್ತು ಮೌಲ್ಯ ಪ್ರಸ್ತಾಪ',
    'Business Model Canvas': 'ವ್ಯವಹಾರ ಮಾದರಿ ನಕ್ಷೆ', 'SWOT analysis': 'SWOT ವಿಶ್ಲೇಷಣೆ', 'Target market': 'ಗುರಿ ಮಾರುಕಟ್ಟೆ', 'Revenue streams': 'ಆದಾಯದ ಮೂಲಗಳು',
    'Operating costs': 'ಕಾರ್ಯಾಚರಣೆಯ ವೆಚ್ಚಗಳು', 'Marketing & scalability': 'ಮಾರುಕಟ್ಟೆ ಮತ್ತು ವಿಸ್ತರಣಾ ಸಾಮರ್ಥ್ಯ', 'Key partners': 'ಪ್ರಮುಖ ಪಾಲುದಾರರು',
    'Key activities': 'ಪ್ರಮುಖ ಚಟುವಟಿಕೆಗಳು', 'Value proposition': 'ಮೌಲ್ಯ ಪ್ರಸ್ತಾಪ', 'Customer relationships': 'ಗ್ರಾಹಕರೊಂದಿಗಿನ ಸಂಬಂಧಗಳು',
    'Customer segments': 'ಗ್ರಾಹಕರ ವಿಭಾಗಗಳು', 'Key resources': 'ಪ್ರಮುಖ ಸಂಪನ್ಮೂಲಗಳು', 'Channels': 'ಸಂಪರ್ಕ ಮಾರ್ಗಗಳು', 'Cost structure': 'ವೆಚ್ಚದ ರಚನೆ',
    'Strengths': 'ಸಾಮರ್ಥ್ಯಗಳು', 'Weaknesses': 'ದೌರ್ಬಲ್ಯಗಳು', 'Opportunities': 'ಅವಕಾಶಗಳು', 'Threats': 'ಅಪಾಯಗಳು',
    'Demo credentials (developer / demo only)': 'ಡೆಮೋ ಲಾಗಿನ್ ವಿವರಗಳು (ಅಭಿವೃದ್ಧಿ / ಡೆಮೋ ಬಳಕೆಗೆ ಮಾತ್ರ)', 'All people, centres and records are fictional sample data.': 'ಎಲ್ಲ ವ್ಯಕ್ತಿಗಳು, ಕೇಂದ್ರಗಳು ಮತ್ತು ದಾಖಲೆಗಳು ಕಾಲ್ಪನಿಕ ಮಾದರಿ ಮಾಹಿತಿ.',
    'Role': 'ಪಾತ್ರ', 'Notes': 'ಟಿಪ್ಪಣಿಗಳು', 'Administrator': 'ನಿರ್ವಾಹಕರು', 'Community member': 'ಸಮುದಾಯದ ಸದಸ್ಯರು',
    'Your name': 'ನಿಮ್ಮ ಹೆಸರು', 'Please wait...': 'ದಯವಿಟ್ಟು ಕಾಯಿರಿ...', 'No menu added today. Add': 'ಇಂದು ಯಾವುದೇ ಮೆನು ಸೇರಿಸಿಲ್ಲ. ಸೇರಿಸಿ',
  };

  Object.assign(kn, {
    'Welcome,': 'ಸ್ವಾಗತ,', 'Record completion:': 'ಪೂರ್ಣಗೊಳಿಸಿದುದನ್ನು ದಾಖಲಿಸಿ:', 'Attendance:': 'ಹಾಜರಾತಿ:',
    'Monthly attendance summary:': 'ಮಾಸಿಕ ಹಾಜರಾತಿ ಸಾರಾಂಶ:', 'Edit user:': 'ಬಳಕೆದಾರರ ವಿವರ ತಿದ್ದುಪಡಿ:', 'Reply to:': 'ಇದಕ್ಕೆ ಪ್ರತ್ಯುತ್ತರ:',
    'Message:': 'ಸಂದೇಶ:', 'Week of': 'ವಾರದ ಆರಂಭ', 'pending parent queries': 'ಪೋಷಕರ ಮನವಿಗಳು ಬಾಕಿಯಿವೆ', 'children': 'ಮಕ್ಕಳು',
    'Date of birth': 'ಜನ್ಮ ದಿನಾಂಕ', 'Guardian name': 'ಪೋಷಕರ ಹೆಸರು', 'Parent / guardian name': 'ಪೋಷಕರ ಹೆಸರು',
    'Parent contact': 'ಪೋಷಕರ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ', 'Enrollment date': 'ನೋಂದಣಿ ದಿನಾಂಕ', 'Enrollment status': 'ನೋಂದಣಿ ಸ್ಥಿತಿ',
    'Parent login username (creates or links the parent account)': 'ಪೋಷಕರ ಲಾಗಿನ್ ಬಳಕೆದಾರ ಹೆಸರು (ಪೋಷಕರ ಖಾತೆಯನ್ನು ರಚಿಸುತ್ತದೆ ಅಥವಾ ಜೋಡಿಸುತ್ತದೆ)',
    'Password (only for a NEW parent account)': 'ಪಾಸ್‌ವರ್ಡ್ (ಹೊಸ ಪೋಷಕರ ಖಾತೆಗೆ ಮಾತ್ರ)', 'Centre (leave blank for all centres)': 'ಕೇಂದ್ರ (ಎಲ್ಲಾ ಕೇಂದ್ರಗಳಿಗೆ ಖಾಲಿ ಬಿಡಿ)',
    'Centre (blank = all)': 'ಕೇಂದ್ರ (ಖಾಲಿ = ಎಲ್ಲಾ)', 'Relation (Mother, Father...)': 'ಸಂಬಂಧ (ತಾಯಿ, ತಂದೆ...)',
    'Email:': 'ಇಮೇಲ್:', 'Phone:': 'ದೂರವಾಣಿ:', 'Address:': 'ವಿಳಾಸ:', 'Subject': 'ವಿಷಯ', 'Response': 'ಪ್ರತ್ಯುತ್ತರ',
    'Items (one per line)': 'ಸಾಮಗ್ರಿಗಳು (ಪ್ರತಿ ಸಾಲಿಗೆ ಒಂದು)', 'Unit (kg, packs, pieces...)': 'ಘಟಕ (ಕೆ.ಜಿ., ಪ್ಯಾಕ್, ತುಣುಕು...)',
    'Measurement date': 'ಅಳತೆಯ ದಿನಾಂಕ', 'Change vs previous (kg)': 'ಹಿಂದಿನ ಅಳತೆಗೆ ಹೋಲಿಸಿದ ಬದಲಾವಣೆ (ಕೆ.ಜಿ.)',
    'Worksheet (PDF/PNG/JPG, max 4 MB)': 'ಅಭ್ಯಾಸ ಹಾಳೆ (PDF/PNG/JPG, ಗರಿಷ್ಠ 4 MB)', 'Item name': 'ಸಾಮಗ್ರಿಯ ಹೆಸರು',
    'Opening quantity': 'ಆರಂಭಿಕ ಪ್ರಮಾಣ', 'Movement': 'ಚಲನೆ', 'Audience': 'ಯಾರಿಗೆ', 'Workers and parents': 'ಕಾರ್ಯಕರ್ತೆಯರು ಮತ್ತು ಪೋಷಕರು',
    'Workers only': 'ಕಾರ್ಯಕರ್ತೆಯರಿಗೆ ಮಾತ್ರ', 'Parents only': 'ಪೋಷಕರಿಗೆ ಮಾತ್ರ', 'Default minimum stock level': 'ಪೂರ್ವನಿಯೋಜಿತ ಕನಿಷ್ಠ ದಾಸ್ತಾನು ಮಟ್ಟ',
    'Low only': 'ಕಡಿಮೆ ಇರುವವು ಮಾತ್ರ', 'Low stock only': 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಮಾತ್ರ', 'Edit / set minimum': 'ತಿದ್ದುಪಡಿ / ಕನಿಷ್ಠ ಪ್ರಮಾಣ ಹೊಂದಿಸಿ',
    'ID': 'ಗುರುತು ಸಂಖ್ಯೆ', 'Location': 'ಸ್ಥಳ', 'Hours': 'ಸಮಯ', 'Meals served': 'ವಿತರಿಸಿದ ಊಟಗಳು', 'Low-stock items': 'ಕಡಿಮೆ ದಾಸ್ತಾನಿನ ಸಾಮಗ್ರಿಗಳು',
    'DOB': 'ಜನ್ಮ ದಿನಾಂಕ', 'Enrolled': 'ನೋಂದಣಿ', 'Donor (admin view only)': 'ದೇಣಿಗೆದಾರ (ನಿರ್ವಾಹಕರಿಗೆ ಮಾತ್ರ)',
    'Anganwadi Centres (with performance comparison)': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು (ಕಾರ್ಯಕ್ಷಮತೆ ಹೋಲಿಕೆಯೊಂದಿಗೆ)', 'Add Anganwadi Centre': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರ ಸೇರಿಸಿ',
    'Edit Centre': 'ಕೇಂದ್ರದ ವಿವರ ತಿದ್ದುಪಡಿ', 'Create user': 'ಬಳಕೆದಾರರನ್ನು ರಚಿಸಿ', 'User activity': 'ಬಳಕೆದಾರರ ಚಟುವಟಿಕೆ',
    'Children (all centres)': 'ಮಕ್ಕಳು (ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು)', 'Inventory (all centres)': 'ದಾಸ್ತಾನು (ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು)',
    'Volunteer Applications': 'ಸ್ವಯಂಸೇವಕರ ಅರ್ಜಿಗಳು', 'Partnership Proposals': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆಗಳು', 'New announcement': 'ಹೊಸ ಸೂಚನೆ',
    'Events & Meetings': 'ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಭೆಗಳು', 'Schedule event / meeting': 'ಕಾರ್ಯಕ್ರಮ / ಸಭೆ ನಿಗದಿಪಡಿಸಿ', 'Platform settings': 'ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'Role permissions (enforced on the server)': 'ಪಾತ್ರದ ಅನುಮತಿಗಳು (ಸರ್ವರ್‌ನಲ್ಲಿ ಜಾರಿಗೊಳಿಸಲಾಗಿದೆ)', 'Contact (phone)': 'ಸಂಪರ್ಕ (ದೂರವಾಣಿ)',
    'Anganwadi Worker': 'ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ', 'Parent / Guardian': 'ಪೋಷಕರು / ಪಾಲಕರು', 'Community Member': 'ಸಮುದಾಯದ ಸದಸ್ಯರು',
    'Activate/Deactivate': 'ಸಕ್ರಿಯ / ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ', 'Volunteer participation history': 'ಸ್ವಯಂಸೇವಕರ ಭಾಗವಹಿಸುವಿಕೆ ಇತಿಹಾಸ',
    'Monthly summary': 'ಮಾಸಿಕ ಸಾರಾಂಶ', 'Absent today': 'ಇಂದು ಗೈರುಹಾಜರಾದವರು', 'Today': 'ಇಂದು', 'Present (30 days)': 'ಹಾಜರಾತಿ (30 ದಿನಗಳು)',
    'Absent (30 days)': 'ಗೈರುಹಾಜರಿ (30 ದಿನಗಳು)', 'Age': 'ವಯಸ್ಸು', 'No active children registered yet.': 'ಇನ್ನೂ ಸಕ್ರಿಯ ಮಕ್ಕಳನ್ನು ನೋಂದಾಯಿಸಿಲ್ಲ.',
    'No attendance yet.': 'ಇನ್ನೂ ಹಾಜರಾತಿ ದಾಖಲಿಸಿಲ್ಲ.', 'No measurements yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಅಳತೆ ದಾಖಲಿಸಿಲ್ಲ.',
    'Parents and guardians are registered by their Anganwadi centre. Please ask your worker.': 'ಪೋಷಕರು ಮತ್ತು ಪಾಲಕರನ್ನು ಅವರ ಅಂಗನವಾಡಿ ಕೇಂದ್ರವೇ ನೋಂದಾಯಿಸುತ್ತದೆ. ದಯವಿಟ್ಟು ನಿಮ್ಮ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'For security, passwords are reset by an administrator. Contact your Anganwadi worker or the platform administrator. They will give you a temporary password, and you will be asked to choose a new one at your next login.': 'ಭದ್ರತೆಗಾಗಿ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ನಿರ್ವಾಹಕರೇ ಮರುಹೊಂದಿಸುತ್ತಾರೆ. ನಿಮ್ಮ ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ವೇದಿಕೆಯ ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ. ಅವರು ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ನೀಡುತ್ತಾರೆ; ಮುಂದಿನ ಲಾಗಿನ್‌ನಲ್ಲಿ ಹೊಸ ಪಾಸ್‌ವರ್ಡ್ ಆಯ್ಕೆಮಾಡಿ.',
    'Smart Anganwadi is an independent project. It is not an official government application and claims no government affiliation or approval.': 'ಸ್ಮಾರ್ಟ್ ಅಂಗನವಾಡಿ ಸ್ವತಂತ್ರ ಯೋಜನೆಯಾಗಿದೆ. ಇದು ಸರ್ಕಾರಿ ಅಧಿಕೃತ ಅಪ್ಲಿಕೇಶನ್ ಅಲ್ಲ; ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಬಂಧ ಅಥವಾ ಅನುಮೋದನೆಯನ್ನು ಹೊಂದಿದೆ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವುದಿಲ್ಲ.',
    'Anganwadi centres are community childcare centres that support young children (0-6 years) with early learning, supplementary nutrition, health awareness and parent outreach.': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು ಸಮುದಾಯದ ಮಕ್ಕಳ ಆರೈಕೆ ಕೇಂದ್ರಗಳಾಗಿವೆ. ಇಲ್ಲಿ 0–6 ವರ್ಷದ ಮಕ್ಕಳಿಗೆ ಪ್ರಾಥಮಿಕ ಕಲಿಕೆ, ಪೂರಕ ಪೌಷ್ಟಿಕ ಆಹಾರ, ಆರೋಗ್ಯ ಜಾಗೃತಿ ಮತ್ತು ಪೋಷಕರ ಸಂಪರ್ಕದ ಬೆಂಬಲ ದೊರೆಯುತ್ತದೆ.',
    'Smart Anganwadi gives workers, parents, administrators and community supporters one secure place to manage daily operations and communicate.': 'ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯರು, ಪೋಷಕರು, ನಿರ್ವಾಹಕರು ಮತ್ತು ಸಮುದಾಯದ ಸಹಾಯಕರಿಗೆ ದೈನಂದಿನ ಕೆಲಸ ನಿರ್ವಹಿಸಲು ಹಾಗೂ ಸಂಪರ್ಕದಲ್ಲಿರಲು ಸ್ಮಾರ್ಟ್ ಅಂಗನವಾಡಿ ಸುರಕ್ಷಿತ ವೇದಿಕೆಯನ್ನು ಒದಗಿಸುತ್ತದೆ.',
    'Register children, maintain profiles and guardian details, manage enrolment and centre transfers.': 'ಮಕ್ಕಳನ್ನು ನೋಂದಾಯಿಸಿ, ಪ್ರೊಫೈಲ್ ಮತ್ತು ಪೋಷಕರ ವಿವರಗಳನ್ನು ನಿರ್ವಹಿಸಿ, ನೋಂದಣಿ ಹಾಗೂ ಕೇಂದ್ರ ವರ್ಗಾವಣೆಯನ್ನು ದಾಖಲಿಸಿ.',
    'One-tap daily attendance with duplicate protection, history and monthly summaries.': 'ನಕಲಿ ದಾಖಲಾತಿ ತಡೆಯುವ ವ್ಯವಸ್ಥೆ, ಇತಿಹಾಸ ಮತ್ತು ಮಾಸಿಕ ಸಾರಾಂಶದೊಂದಿಗೆ ಒಂದು ಸ್ಪರ್ಶದಲ್ಲಿ ದೈನಂದಿನ ಹಾಜರಾತಿ ದಾಖಲಿಸಿ.',
    'Daily and weekly menus, food distribution records and nutrition reports.': 'ದೈನಂದಿನ ಮತ್ತು ವಾರದ ಮೆನುಗಳು, ಆಹಾರ ವಿತರಣೆ ದಾಖಲೆಗಳು ಮತ್ತು ಪೌಷ್ಟಿಕತೆ ವರದಿಗಳು.',
    'Record height and weight, view charts, and get follow-up flags (screening only, never a diagnosis).': 'ಎತ್ತರ ಮತ್ತು ತೂಕ ದಾಖಲಿಸಿ, ಚಾರ್ಟ್‌ಗಳನ್ನು ವೀಕ್ಷಿಸಿ, ಮುಂದಿನ ಪರಿಶೀಲನೆ ಸೂಚನೆ ಪಡೆಯಿರಿ (ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆ ಮಾತ್ರ; ರೋಗನಿರ್ಣಯವಲ್ಲ).',
    'Plan activities, share worksheets and record which children completed them.': 'ಚಟುವಟಿಕೆಗಳನ್ನು ಯೋಜಿಸಿ, ಅಭ್ಯಾಸ ಹಾಳೆಗಳನ್ನು ಹಂಚಿ, ಪೂರ್ಣಗೊಳಿಸಿದ ಮಕ್ಕಳ ವಿವರ ದಾಖಲಿಸಿ.',
    'Announcements, meeting reminders and a private query channel. Parents only ever see their own child\'s data.': 'ಸೂಚನೆಗಳು, ಸಭೆಯ ಜ್ಞಾಪನೆಗಳು ಮತ್ತು ಖಾಸಗಿ ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸುವ ವ್ಯವಸ್ಥೆ. ಪೋಷಕರು ತಮ್ಮ ಮಗುವಿನ ಮಾಹಿತಿಯನ್ನು ಮಾತ್ರ ನೋಡುತ್ತಾರೆ.',
    'Track stock received/consumed, low-stock alerts and stock requests to administrators.': 'ಸ್ವೀಕರಿಸಿದ ಮತ್ತು ಬಳಕೆಯಾದ ದಾಸ್ತಾನು, ಕಡಿಮೆ ದಾಸ್ತಾನು ಎಚ್ಚರಿಕೆಗಳು ಹಾಗೂ ನಿರ್ವಾಹಕರಿಗೆ ಸಲ್ಲಿಸಿದ ಬೇಡಿಕೆಗಳನ್ನು ದಾಖಲಿಸಿ.',
    'The first years of life shape growth, learning and immunity. A mix of cereals, pulses, vegetables, fruits, milk/eggs and healthy fats supports healthy development.': 'ಜೀವನದ ಆರಂಭಿಕ ವರ್ಷಗಳು ಬೆಳವಣಿಗೆ, ಕಲಿಕೆ ಮತ್ತು ರೋಗನಿರೋಧಕ ಶಕ್ತಿಗೆ ಮುಖ್ಯ. ಧಾನ್ಯ, ಬೇಳೆಕಾಳು, ತರಕಾರಿ, ಹಣ್ಣು, ಹಾಲು / ಮೊಟ್ಟೆ ಮತ್ತು ಆರೋಗ್ಯಕರ ಕೊಬ್ಬಿನ ಸಮತೋಲನವು ಆರೋಗ್ಯಕರ ಬೆಳವಣಿಗೆಗೆ ನೆರವಾಗುತ್ತದೆ.',
    'Seasonal local fruits such as banana, guava, papaya': 'ಬಾಳೆಹಣ್ಣು, ಸೀಬೆಹಣ್ಣು, ಪಪ್ಪಾಯಿಯಂತಹ ಸ್ಥಳೀಯ ಋತುಮಾನದ ಹಣ್ಣುಗಳು',
    'Milk, curd and eggs (where culturally appropriate)': 'ಹಾಲು, ಮೊಸರು ಮತ್ತು ಮೊಟ್ಟೆ (ಸ್ಥಳೀಯ ಆಹಾರ ಪದ್ಧತಿಗೆ ಅನುಗುಣವಾಗಿ)',
    'Mon: Vegetable khichdi + banana': 'ಸೋಮ: ತರಕಾರಿ ಖಿಚಡಿ + ಬಾಳೆಹಣ್ಣು', 'Tue: Ragi porridge + boiled egg / sprouts': 'ಮಂಗಳ: ರಾಗಿ ಗಂಜಿ + ಬೇಯಿಸಿದ ಮೊಟ್ಟೆ / ಮೊಳಕೆಕಾಳು',
    'Wed: Dal rice + seasonal vegetable': 'ಬುಧ: ಬೇಳೆ ಅನ್ನ + ಋತುಮಾನದ ತರಕಾರಿ', 'Thu: Vegetable upma + milk': 'ಗುರು: ತರಕಾರಿ ಉಪ್ಪಿಟ್ಟು + ಹಾಲು',
    'Fri: Chapati, dal and greens': 'ಶುಕ್ರ: ಚಪಾತಿ, ಬೇಳೆ ಮತ್ತು ಸೊಪ್ಪು', 'Sat: Poha with peanuts + fruit': 'ಶನಿ: ಶೇಂಗಾ ಅವಲಕ್ಕಿ + ಹಣ್ಣು',
    'Letter songs, tracing in sand or on slates, picture-letter matching.': 'ಅಕ್ಷರ ಗೀತೆಗಳು, ಮರಳು ಅಥವಾ ಬಳಪದ ಹಲಗೆಯಲ್ಲಿ ಅಕ್ಷರ ಬರೆಯುವುದು, ಚಿತ್ರಕ್ಕೆ ಅಕ್ಷರ ಹೊಂದಿಸುವುದು.',
    'Counting seeds, stones and leaves; simple sorting and number rhymes.': 'ಬೀಜ, ಕಲ್ಲು ಮತ್ತು ಎಲೆಗಳನ್ನು ಎಣಿಸುವುದು; ವಿಂಗಡಿಸುವ ಆಟಗಳು ಮತ್ತು ಸಂಖ್ಯೆಯ ಹಾಡುಗಳು.',
    'Free drawing, finger painting and colouring to build fine motor skills.': 'ಸೂಕ್ಷ್ಮ ಚಲನಾ ಕೌಶಲ ಬೆಳೆಸಲು ಮುಕ್ತ ಚಿತ್ರ ಬಿಡಿಸುವುದು, ಬೆರಳಿನಿಂದ ಬಣ್ಣ ಹಚ್ಚುವುದು ಮತ್ತು ಬಣ್ಣ ತುಂಬುವುದು.',
    'Picture stories, folk tales and role play to grow vocabulary and imagination.': 'ಪದಸಂಪತ್ತು ಮತ್ತು ಕಲ್ಪನೆ ಬೆಳೆಸಲು ಚಿತ್ರಕಥೆ, ಜನಪದ ಕಥೆ ಮತ್ತು ಪಾತ್ರಾಭಿನಯ.',
    'Colour hunts around the centre and colour-sorting games.': 'ಕೇಂದ್ರದ ಸುತ್ತ ಬಣ್ಣಗಳನ್ನು ಗುರುತಿಸುವುದು ಮತ್ತು ಬಣ್ಣ ವಿಂಗಡಿಸುವ ಆಟಗಳು.',
    'Action rhymes and songs in the local language.': 'ಸ್ಥಳೀಯ ಭಾಷೆಯ ಅಭಿನಯದ ಪದ್ಯಗಳು ಮತ್ತು ಹಾಡುಗಳು.',
    'Workers can upload simple worksheets; parents of enrolled children can download them from their dashboard.': 'ಕಾರ್ಯಕರ್ತೆಯರು ಸರಳ ಅಭ್ಯಾಸ ಹಾಳೆಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದು; ನೋಂದಾಯಿತ ಮಕ್ಕಳ ಪೋಷಕರು ತಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಅವುಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬಹುದು.',
    'Children grow at different speeds. Talk, sing and play daily; discuss any concern with your Anganwadi worker or a doctor.': 'ಮಕ್ಕಳು ವಿಭಿನ್ನ ವೇಗದಲ್ಲಿ ಬೆಳೆಯುತ್ತಾರೆ. ಪ್ರತಿದಿನ ಮಾತನಾಡಿ, ಹಾಡಿ, ಆಟವಾಡಿ; ಯಾವುದೇ ಕಾಳಜಿಯನ್ನು ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ವೈದ್ಯರೊಂದಿಗೆ ಚರ್ಚಿಸಿ.',
    'Include a pulse/grain combination in meals': 'ಊಟದಲ್ಲಿ ಬೇಳೆಕಾಳು ಮತ್ತು ಧಾನ್ಯಗಳ ಸಂಯೋಜನೆ ಇರಲಿ', 'Add vegetables or greens daily': 'ಪ್ರತಿದಿನ ತರಕಾರಿ ಅಥವಾ ಸೊಪ್ಪು ಸೇರಿಸಿ',
    'Avoid forcing food; offer again calmly': 'ಬಲವಂತವಾಗಿ ಊಟ ಮಾಡಿಸಬೇಡಿ; ಶಾಂತವಾಗಿ ಮತ್ತೆ ನೀಡಿ', 'Continue breastfeeding as advised by health workers': 'ಆರೋಗ್ಯ ಕಾರ್ಯಕರ್ತರ ಸಲಹೆಯಂತೆ ಎದೆಹಾಲು ನೀಡುವುದನ್ನು ಮುಂದುವರಿಸಿ',
    'Hand washing before meals and after toilet': 'ಊಟಕ್ಕೂ ಮೊದಲು ಮತ್ತು ಶೌಚಾಲಯ ಬಳಸಿದ ನಂತರ ಕೈ ತೊಳೆಯಿರಿ', 'Boiled or filtered drinking water': 'ಕುದಿಸಿದ ಅಥವಾ ಶುದ್ಧೀಕರಿಸಿದ ಕುಡಿಯುವ ನೀರು',
    'Keep immunisation records up to date': 'ಲಸಿಕೆ ದಾಖಲೆಯನ್ನು ನವೀಕೃತವಾಗಿಡಿ', 'Read or tell a story every day': 'ಪ್ರತಿದಿನ ಕಥೆ ಓದಿ ಅಥವಾ ಹೇಳಿ',
    'Count steps, fruits and toys together': 'ಹೆಜ್ಜೆ, ಹಣ್ಣು ಮತ್ತು ಆಟಿಕೆಗಳನ್ನು ಒಟ್ಟಿಗೆ ಎಣಿಸಿ', 'Draw with chalk or a stick on the ground': 'ನೆಲದ ಮೇಲೆ ಸೀಮೆಸುಣ್ಣ ಅಥವಾ ಕಡ್ಡಿಯಿಂದ ಚಿತ್ರ ಬಿಡಿಸಿ',
    'Sing rhymes during chores': 'ಮನೆಯ ಕೆಲಸ ಮಾಡುವಾಗ ಪದ್ಯಗಳನ್ನು ಹಾಡಿ',
    'Register a free community account, then apply as a volunteer. Administrators review each application.': 'ಉಚಿತ ಸಮುದಾಯ ಖಾತೆ ತೆರೆಯಿರಿ, ನಂತರ ಸ್ವಯಂಸೇವಕರಾಗಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ. ನಿರ್ವಾಹಕರು ಪ್ರತಿ ಅರ್ಜಿಯನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.',
    'Donate educational materials, toys and activity kits, hygiene supplies or nutrition support. Donation details stay private.': 'ಶೈಕ್ಷಣಿಕ ಸಾಮಗ್ರಿ, ಆಟಿಕೆ ಮತ್ತು ಚಟುವಟಿಕೆ ಕಿಟ್‌ಗಳು, ಸ್ವಚ್ಛತಾ ಸಾಮಗ್ರಿ ಅಥವಾ ಪೌಷ್ಟಿಕ ಆಹಾರಕ್ಕೆ ದೇಣಿಗೆ ನೀಡಿ. ದೇಣಿಗೆಯ ವಿವರಗಳು ಗೌಪ್ಯವಾಗಿರುತ್ತವೆ.',
    'Local organisations can submit partnership proposals from their dashboard.': 'ಸ್ಥಳೀಯ ಸಂಸ್ಥೆಗಳು ತಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ ಸಲ್ಲಿಸಬಹುದು.',
    'Companies can sponsor learning kits and training. Core child welfare information always remains free to families.': 'ಕಂಪನಿಗಳು ಕಲಿಕಾ ಕಿಟ್ ಮತ್ತು ತರಬೇತಿಗೆ ಪ್ರಾಯೋಜಕತ್ವ ನೀಡಬಹುದು. ಮಕ್ಕಳ ಕಲ್ಯಾಣದ ಮೂಲ ಮಾಹಿತಿ ಕುಟುಂಬಗಳಿಗೆ ಯಾವಾಗಲೂ ಉಚಿತ.',
    'Select language': 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ', 'English': 'English',
    'Centre status updated.': 'ಕೇಂದ್ರದ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ.', 'Attendance saved.': 'ಹಾಜರಾತಿ ಉಳಿಸಲಾಗಿದೆ.',
    'Attendance (last 30 days)': 'ಹಾಜರಾತಿ (ಕಳೆದ 30 ದಿನಗಳು)', 'Growth history': 'ಬೆಳವಣಿಗೆ ಇತಿಹಾಸ', 'Administrator actions': 'ನಿರ್ವಾಹಕರ ಕಾರ್ಯಗಳು',
    'Age': 'ವಯಸ್ಸು', 'Enrolled on': 'ನೋಂದಣಿ ದಿನಾಂಕ', 'Guardian contact': 'ಪೋಷಕರ ಸಂಪರ್ಕ ಸಂಖ್ಯೆ', 'Emergency contact': 'ತುರ್ತು ಸಂಪರ್ಕ ಸಂಖ್ಯೆ',
    'Enrollment status': 'ನೋಂದಣಿ ಸ್ಥಿತಿ', 'Transfer to centre': 'ಕೇಂದ್ರಕ್ಕೆ ವರ್ಗಾಯಿಸಿ', 'Link verified guardian': 'ದೃಢೀಕೃತ ಪೋಷಕರನ್ನು ಜೋಡಿಸಿ',
    'Date of birth': 'ಜನ್ಮ ದಿನಾಂಕ', 'Status': 'ಸ್ಥಿತಿ', 'Address': 'ವಿಳಾಸ', 'Guardian': 'ಪೋಷಕರು', 'Present': 'ಹಾಜರಿದ್ದಾರೆ', 'Absent': 'ಗೈರುಹಾಜರು',
    'Growth monitoring': 'ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆ', 'Enrollment / transfer history': 'ನೋಂದಣಿ / ವರ್ಗಾವಣೆ ಇತಿಹಾಸ',
    'Centres with performance comparison': 'ಕಾರ್ಯಕ್ಷಮತೆ ಹೋಲಿಕೆಯಿರುವ ಕೇಂದ್ರಗಳು', 'Add centre': 'ಕೇಂದ್ರ ಸೇರಿಸಿ', 'Edit Centre': 'ಕೇಂದ್ರದ ವಿವರ ತಿದ್ದುಪಡಿ',
    'Create user': 'ಬಳಕೆದಾರರನ್ನು ರಚಿಸಿ', 'Edit user': 'ಬಳಕೆದಾರರ ವಿವರ ತಿದ್ದುಪಡಿ', 'User activity': 'ಬಳಕೆದಾರರ ಚಟುವಟಿಕೆ',
    'Children (all centres)': 'ಮಕ್ಕಳು (ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು)', 'Inventory (all centres)': 'ದಾಸ್ತಾನು (ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು)', 'Stock Requests': 'ದಾಸ್ತಾನು ಬೇಡಿಕೆಗಳು',
    'Volunteer Applications': 'ಸ್ವಯಂಸೇವಕರ ಅರ್ಜಿಗಳು', 'Partnership Proposals': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆಗಳು', 'New announcement': 'ಹೊಸ ಸೂಚನೆ',
    'Events & Meetings': 'ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಭೆಗಳು', 'Schedule event / meeting': 'ಕಾರ್ಯಕ್ರಮ / ಸಭೆ ನಿಗದಿಪಡಿಸಿ', 'Platform settings': 'ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು',
    'Audit logs': 'ಚಟುವಟಿಕೆ ದಾಖಲೆಗಳು', 'Role permissions (enforced on the server)': 'ಪಾತ್ರದ ಅನುಮತಿಗಳು (ಸರ್ವರ್‌ನಲ್ಲಿ ಜಾರಿಗೊಳಿಸಲಾಗಿದೆ)',
    'Centre ID / code': 'ಕೇಂದ್ರದ ಗುರುತು ಸಂಖ್ಯೆ / ಕೋಡ್', 'Location / ward': 'ಸ್ಥಳ / ವಾರ್ಡ್', 'Contact (phone)': 'ಸಂಪರ್ಕ (ದೂರವಾಣಿ)',
    'Operating hours': 'ಕಾರ್ಯನಿರ್ವಹಣೆಯ ಸಮಯ', 'Temporary password': 'ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್', 'Anganwadi Worker': 'ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ',
    'Parent / Guardian': 'ಪೋಷಕರು / ಪಾಲಕರು', 'Community Member': 'ಸಮುದಾಯದ ಸದಸ್ಯರು', 'Role': 'ಪಾತ್ರ', 'Full name': 'ಪೂರ್ಣ ಹೆಸರು',
    'Email': 'ಇಮೇಲ್', 'Assigned centre': 'ನಿಯೋಜಿತ ಕೇಂದ್ರ', 'Activity': 'ಚಟುವಟಿಕೆ', 'Activate/Deactivate': 'ಸಕ್ರಿಯ / ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ',
    'Edit / set minimum': 'ತಿದ್ದುಪಡಿ / ಕನಿಷ್ಠ ಪ್ರಮಾಣ ಹೊಂದಿಸಿ', 'Stock in / out': 'ದಾಸ್ತಾನು ಒಳಗೆ / ಹೊರಗೆ', 'Transactions': 'ವಹಿವಾಟುಗಳು',
    'Stock transactions': 'ದಾಸ್ತಾನು ವಹಿವಾಟುಗಳು', 'My stock requests': 'ನನ್ನ ದಾಸ್ತಾನು ಬೇಡಿಕೆಗಳು', 'Parent queries & requests': 'ಪೋಷಕರ ಪ್ರಶ್ನೆಗಳು ಮತ್ತು ಮನವಿಗಳು',
    'Meetings & events': 'ಸಭೆಗಳು ಮತ್ತು ಕಾರ್ಯಕ್ರಮಗಳು', 'Schedule meeting': 'ಸಭೆ ನಿಗದಿಪಡಿಸಿ', 'Record food distribution': 'ಆಹಾರ ವಿತರಣೆಯನ್ನು ದಾಖಲಿಸಿ',
    'Food distribution history': 'ಆಹಾರ ವಿತರಣೆ ಇತಿಹಾಸ', 'Food menus (history)': 'ಆಹಾರ ಮೆನುಗಳು (ಇತಿಹಾಸ)', 'Add food menu': 'ಆಹಾರ ಮೆನು ಸೇರಿಸಿ',
    'Record completion': 'ಪೂರ್ಣಗೊಳಿಸಿದುದನ್ನು ದಾಖಲಿಸಿ', 'My volunteer application': 'ನನ್ನ ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ', 'Volunteer participation history': 'ಸ್ವಯಂಸೇವಕರ ಭಾಗವಹಿಸುವಿಕೆ ಇತಿಹಾಸ',
    'Donate / support a programme': 'ದೇಣಿಗೆ ನೀಡಿ / ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಬೆಂಬಲಿಸಿ', 'Submit a partnership proposal': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ ಸಲ್ಲಿಸಿ',
    'New request to the Anganwadi centre': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಕ್ಕೆ ಹೊಸ ಮನವಿ', 'Mark all as read': 'ಎಲ್ಲವನ್ನೂ ಓದಿದವು ಎಂದು ಗುರುತಿಸಿ',
    'Daily attendance': 'ದೈನಂದಿನ ಹಾಜರಾತಿ', 'Yearly attendance summary': 'ವಾರ್ಷಿಕ ಹಾಜರಾತಿ ಸಾರಾಂಶ', 'Child enrollment': 'ಮಕ್ಕಳ ನೋಂದಣಿ',
    'Nutrition distribution': 'ಪೌಷ್ಟಿಕ ಆಹಾರ ವಿತರಣೆ', 'Inventory / stock availability & consumption': 'ದಾಸ್ತಾನು / ಸಾಮಗ್ರಿಗಳ ಲಭ್ಯತೆ ಮತ್ತು ಬಳಕೆ',
    'Volunteer participation': 'ಸ್ವಯಂಸೇವಕರ ಭಾಗವಹಿಸುವಿಕೆ', 'No records for the selected filters': 'ಆಯ್ಕೆ ಮಾಡಿದ ಶೋಧಕಗಳಿಗೆ ದಾಖಲೆಗಳಿಲ್ಲ',
    'The centre may discuss follow-up with you. This is not a diagnosis.': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ ಕುರಿತು ಕೇಂದ್ರವು ನಿಮ್ಮೊಂದಿಗೆ ಚರ್ಚಿಸಬಹುದು. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    'Measurements are for information only and are not a medical diagnosis. Please talk to your Anganwadi worker or a doctor with any concern.': 'ಅಳತೆಗಳು ಮಾಹಿತಿಗಾಗಿ ಮಾತ್ರ; ಇವು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ. ಯಾವುದೇ ಕಾಳಜಿ ಇದ್ದರೆ ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ ಅಥವಾ ವೈದ್ಯರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'Flags are screening indicators based on approximate WHO weight-for-age references. They are NOT a diagnosis; refer to health staff for follow-up.': 'ಸೂಚನೆಗಳು WHO ವಯಸ್ಸಿಗೆ ತಕ್ಕ ತೂಕದ ಅಂದಾಜು ಮಾನದಂಡಗಳ ಆಧಾರದ ಪ್ರಾಥಮಿಕ ತಪಾಸಣೆಗಾಗಿ ಮಾತ್ರ. ಇವು ರೋಗನಿರ್ಣಯವಲ್ಲ; ಮುಂದಿನ ಪರಿಶೀಲನೆಗೆ ಆರೋಗ್ಯ ಸಿಬ್ಬಂದಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'Your request has a reply': 'ನಿಮ್ಮ ಮನವಿಗೆ ಪ್ರತ್ಯುತ್ತರ ಬಂದಿದೆ', 'New donation offered': 'ಹೊಸ ದೇಣಿಗೆ ಪ್ರಸ್ತಾಪಿಸಲಾಗಿದೆ',
    'New volunteer application': 'ಹೊಸ ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ', 'New partnership proposal': 'ಹೊಸ ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ', 'New stock request': 'ಹೊಸ ದಾಸ್ತಾನು ಬೇಡಿಕೆ',
    'New parent query': 'ಪೋಷಕರಿಂದ ಹೊಸ ಮನವಿ', 'A community member applied to volunteer.': 'ಸಮುದಾಯದ ಸದಸ್ಯರೊಬ್ಬರು ಸ್ವಯಂಸೇವಕರಾಗಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದಾರೆ.',
    'No menu posted today.': 'ಇಂದು ಯಾವುದೇ ಮೆನು ಪ್ರಕಟಿಸಿಲ್ಲ.', 'No upcoming events.': 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ.', 'None scheduled.': 'ಯಾವುದನ್ನೂ ನಿಗದಿಪಡಿಸಿಲ್ಲ.',
    'All events': 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು', 'No daily menu posted.': 'ದೈನಂದಿನ ಮೆನು ಪ್ರಕಟಿಸಿಲ್ಲ.', 'No weekly menu posted.': 'ವಾರದ ಮೆನು ಪ್ರಕಟಿಸಿಲ್ಲ.',
    'No updates.': 'ಯಾವುದೇ ಹೊಸ ಮಾಹಿತಿ ಇಲ್ಲ.', 'No notifications yet.': 'ಇನ್ನೂ ಯಾವುದೇ ಅಧಿಸೂಚನೆಗಳಿಲ್ಲ.', 'Notifications': 'ಅಧಿಸೂಚನೆಗಳು',
    'Business Model Canvas': 'ವ್ಯವಹಾರ ಮಾದರಿ ನಕ್ಷೆ', 'SWOT analysis': 'SWOT ವಿಶ್ಲೇಷಣೆ', 'Problem': 'ಸಮಸ್ಯೆ', 'Solution & value proposition': 'ಪರಿಹಾರ ಮತ್ತು ಮೌಲ್ಯ ಪ್ರಸ್ತಾಪ',
    'Target market': 'ಗುರಿ ಮಾರುಕಟ್ಟೆ', 'Revenue streams': 'ಆದಾಯದ ಮೂಲಗಳು', 'Operating costs': 'ಕಾರ್ಯಾಚರಣೆಯ ವೆಚ್ಚಗಳು', 'Marketing & scalability': 'ಮಾರುಕಟ್ಟೆ ಮತ್ತು ವಿಸ್ತರಣಾ ಸಾಮರ್ಥ್ಯ',
    'Key partners': 'ಪ್ರಮುಖ ಪಾಲುದಾರರು', 'Key activities': 'ಪ್ರಮುಖ ಚಟುವಟಿಕೆಗಳು', 'Value proposition': 'ಮೌಲ್ಯ ಪ್ರಸ್ತಾಪ', 'Customer relationships': 'ಗ್ರಾಹಕರೊಂದಿಗಿನ ಸಂಬಂಧಗಳು',
    'Customer segments': 'ಗ್ರಾಹಕರ ವಿಭಾಗಗಳು', 'Key resources': 'ಪ್ರಮುಖ ಸಂಪನ್ಮೂಲಗಳು', 'Channels': 'ಸಂಪರ್ಕ ಮಾರ್ಗಗಳು', 'Cost structure': 'ವೆಚ್ಚದ ರಚನೆ',
    'Strengths': 'ಸಾಮರ್ಥ್ಯಗಳು', 'Weaknesses': 'ದೌರ್ಬಲ್ಯಗಳು', 'Opportunities': 'ಅವಕಾಶಗಳು', 'Threats': 'ಅಪಾಯಗಳು',
    'Attendance summary per child': 'ಪ್ರತಿ ಮಗುವಿನ ಹಾಜರಾತಿ ಸಾರಾಂಶ', 'Monthly attendance summary': 'ಮಾಸಿಕ ಹಾಜರಾತಿ ಸಾರಾಂಶ',
    'Growth monitoring summary': 'ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆ ಸಾರಾಂಶ', 'Inventory report': 'ದಾಸ್ತಾನು ವರದಿ',
    'No records for the selected filters': 'ಆಯ್ಕೆ ಮಾಡಿದ ಶೋಧಕಗಳಿಗೆ ದಾಖಲೆಗಳಿಲ್ಲ', 'Generated': 'ರಚಿಸಿದ ದಿನಾಂಕ',
    'Confidential: contains children\'s data, handle responsibly': 'ಗೌಪ್ಯ: ಮಕ್ಕಳ ಮಾಹಿತಿ ಒಳಗೊಂಡಿದೆ; ಜವಾಬ್ದಾರಿಯಿಂದ ನಿರ್ವಹಿಸಿ', 'Demo/sample data': 'ಡೆಮೋ / ಮಾದರಿ ಮಾಹಿತಿ',
    'Independent project. Not affiliated with any government body.': 'ಇದು ಸ್ವತಂತ್ರ ಯೋಜನೆ. ಯಾವುದೇ ಸರ್ಕಾರಿ ಸಂಸ್ಥೆಯೊಂದಿಗೆ ಸಂಬಂಧ ಹೊಂದಿಲ್ಲ.',
    'All demo data is fictional.': 'ಡೆಮೋದಲ್ಲಿನ ಎಲ್ಲ ಮಾಹಿತಿಯೂ ಕಾಲ್ಪನಿಕವಾಗಿದೆ.', 'Demo logins': 'ಡೆಮೋ ಲಾಗಿನ್ ವಿವರಗಳು',
    'Login': 'ಲಾಗಿನ್', 'Register': 'ನೋಂದಣಿ', 'Username': 'ಬಳಕೆದಾರ ಹೆಸರು', 'Password': 'ಪಾಸ್‌ವರ್ಡ್', 'Forgot password?': 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?',
    'Community registration': 'ಸಮುದಾಯ ಸದಸ್ಯರ ನೋಂದಣಿ', 'Welcome,': 'ಸ್ವಾಗತ,', 'Open profile': 'ಪ್ರೊಫೈಲ್ ತೆರೆಯಿರಿ', 'Notifications': 'ಅಧಿಸೂಚನೆಗಳು',
    'Administrator overview': 'ನಿರ್ವಾಹಕರ ಅವಲೋಕನ', 'Centre performance comparison': 'ಕೇಂದ್ರಗಳ ಕಾರ್ಯಕ್ಷಮತೆ ಹೋಲಿಕೆ', 'Add Anganwadi Centre': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರ ಸೇರಿಸಿ',
    'Centre ID / code': 'ಕೇಂದ್ರದ ಗುರುತು ಸಂಖ್ಯೆ / ಕೋಡ್', 'Centre name': 'ಕೇಂದ್ರದ ಹೆಸರು', 'Location / ward': 'ಸ್ಥಳ / ವಾರ್ಡ್', 'Contact (phone)': 'ಸಂಪರ್ಕ (ದೂರವಾಣಿ)',
    'Operating hours': 'ಕಾರ್ಯನಿರ್ವಹಣೆಯ ಸಮಯ', 'Temporary password': 'ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್', 'Assigned centre': 'ನಿಯೋಜಿತ ಕೇಂದ್ರ',
    'Anganwadi Worker': 'ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆ', 'Parent / Guardian': 'ಪೋಷಕರು / ಪಾಲಕರು', 'Community Member': 'ಸಮುದಾಯದ ಸದಸ್ಯರು',
    'Centre (required for workers)': 'ಕೇಂದ್ರ (ಕಾರ್ಯಕರ್ತೆಯರಿಗೆ ಕಡ್ಡಾಯ)', 'Create user': 'ಬಳಕೆದಾರರನ್ನು ರಚಿಸಿ', 'User activity': 'ಬಳಕೆದಾರರ ಚಟುವಟಿಕೆ',
    'Stock Requests': 'ದಾಸ್ತಾನು ಬೇಡಿಕೆಗಳು', 'Volunteer Applications': 'ಸ್ವಯಂಸೇವಕರ ಅರ್ಜಿಗಳು', 'Partnership Proposals': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆಗಳು',
    'New announcement': 'ಹೊಸ ಸೂಚನೆ', 'Events & Meetings': 'ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಭೆಗಳು', 'Schedule event / meeting': 'ಕಾರ್ಯಕ್ರಮ / ಸಭೆ ನಿಗದಿಪಡಿಸಿ',
    'Platform settings': 'ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಸೆಟ್ಟಿಂಗ್‌ಗಳು', 'Role permissions (enforced on the server)': 'ಪಾತ್ರದ ಅನುಮತಿಗಳು (ಸರ್ವರ್‌ನಲ್ಲಿ ಜಾರಿಗೊಳಿಸಲಾಗಿದೆ)',
    'Manage centres / users / settings': 'ಕೇಂದ್ರಗಳು / ಬಳಕೆದಾರರು / ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ನಿರ್ವಹಿಸಿ', 'Register children': 'ಮಕ್ಕಳನ್ನು ನೋಂದಾಯಿಸಿ',
    'View / status': 'ವೀಕ್ಷಣೆ / ಸ್ಥಿತಿ', 'Own centre': 'ಸ್ವಂತ ಕೇಂದ್ರ', 'Mark attendance': 'ಹಾಜರಾತಿ ಗುರುತಿಸಿ', 'View child records': 'ಮಕ್ಕಳ ದಾಖಲೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ',
    'All': 'ಎಲ್ಲಾ', 'Own children only': 'ಸ್ವಂತ ಮಕ್ಕಳ ಮಾಹಿತಿ ಮಾತ್ರ', 'Approve stock / donations / volunteers': 'ದಾಸ್ತಾನು / ದೇಣಿಗೆ / ಸ್ವಯಂಸೇವಕರನ್ನು ಅನುಮೋದಿಸಿ',
    'Submit stock requests': 'ದಾಸ್ತಾನು ಬೇಡಿಕೆ ಸಲ್ಲಿಸಿ', 'Submit queries': 'ಪ್ರಶ್ನೆ ಸಲ್ಲಿಸಿ', 'Respond': 'ಪ್ರತ್ಯುತ್ತರಿಸಿ', 'Volunteer / donate': 'ಸ್ವಯಂಸೇವೆ / ದೇಣಿಗೆ',
    'Approve': 'ಅನುಮೋದಿಸಿ', 'Yes': 'ಹೌದು', 'No': 'ಇಲ್ಲ', 'Centre status updated.': 'ಕೇಂದ್ರದ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ.', 'Settings saved.': 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಉಳಿಸಲಾಗಿದೆ.',
    'Change this centre\'s active status?': 'ಈ ಕೇಂದ್ರದ ಸಕ್ರಿಯ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಬೇಕೇ?', 'Change this account\'s status?': 'ಈ ಖಾತೆಯ ಸ್ಥಿತಿಯನ್ನು ಬದಲಾಯಿಸಬೇಕೇ?',
    'Generate a new temporary password?': 'ಹೊಸ ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ರಚಿಸಬೇಕೇ?', 'Reject this request?': 'ಈ ಬೇಡಿಕೆಯನ್ನು ತಿರಸ್ಕರಿಸಬೇಕೇ?', 'Reject this item?': 'ಈ ಸಾಮಗ್ರಿಯನ್ನು ತಿರಸ್ಕರಿಸಬೇಕೇ?',
    'Volunteer Applications': 'ಸ್ವಯಂಸೇವಕರ ಅರ್ಜಿಗಳು', 'Donations': 'ದೇಣಿಗೆಗಳು', 'Donor (admin view only)': 'ದೇಣಿಗೆದಾರ (ನಿರ್ವಾಹಕರಿಗೆ ಮಾತ್ರ)',
    'My donations': 'ನನ್ನ ದೇಣಿಗೆಗಳು', 'Volunteer participation history': 'ಸ್ವಯಂಸೇವಕರ ಭಾಗವಹಿಸುವಿಕೆ ಇತಿಹಾಸ', 'Event date': 'ಕಾರ್ಯಕ್ರಮದ ದಿನಾಂಕ',
    'Registered on': 'ನೋಂದಾಯಿಸಿದ ದಿನಾಂಕ', 'Apply to volunteer': 'ಸ್ವಯಂಸೇವಕರಾಗಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿ', 'Donate / support a programme': 'ದೇಣಿಗೆ ನೀಡಿ / ಕಾರ್ಯಕ್ರಮಕ್ಕೆ ಬೆಂಬಲಿಸಿ',
    'Educational materials': 'ಶೈಕ್ಷಣಿಕ ಸಾಮಗ್ರಿಗಳು', 'Toys and activity kits': 'ಆಟಿಕೆಗಳು ಮತ್ತು ಚಟುವಟಿಕೆ ಕಿಟ್‌ಗಳು', 'Hygiene supplies': 'ಸ್ವಚ್ಛತಾ ಸಾಮಗ್ರಿಗಳು',
    'Nutrition support': 'ಪೌಷ್ಟಿಕ ಆಹಾರ ಬೆಂಬಲ', 'Other approved essentials': 'ಇತರೆ ಅನುಮೋದಿತ ಅಗತ್ಯ ವಸ್ತುಗಳು', 'Submit a partnership proposal': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ ಸಲ್ಲಿಸಿ',
    'Organisation (optional)': 'ಸಂಸ್ಥೆ (ಐಚ್ಛಿಕ)', 'Proposal title': 'ಪ್ರಸ್ತಾವನೆಯ ಶೀರ್ಷಿಕೆ', 'Details': 'ವಿವರಗಳು', 'My proposals': 'ನನ್ನ ಪ್ರಸ್ತಾವನೆಗಳು',
    'My volunteer application': 'ನನ್ನ ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ', 'Skills / how you can help': 'ಕೌಶಲ್ಯಗಳು / ನೀವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು', 'Availability (days / hours)': 'ಲಭ್ಯತೆ (ದಿನಗಳು / ಗಂಟೆಗಳು)',
    'Events & community initiatives': 'ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಮುದಾಯದ ಉಪಕ್ರಮಗಳು', 'Register to volunteer': 'ಸ್ವಯಂಸೇವಕರಾಗಿ ನೋಂದಾಯಿಸಿ',
    'Donate': 'ದೇಣಿಗೆ ನೀಡಿ', 'My Donations': 'ನನ್ನ ದೇಣಿಗೆಗಳು', 'Participation': 'ಭಾಗವಹಿಸುವಿಕೆ', 'Partnership Proposal': 'ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ',
    'Volunteer status': 'ಸ್ವಯಂಸೇವಕ ಸ್ಥಿತಿ', 'Events joined': 'ಭಾಗವಹಿಸಿದ ಕಾರ್ಯಕ್ರಮಗಳು', 'Community donations approved': 'ಅನುಮೋದಿತ ಸಮುದಾಯ ದೇಣಿಗೆಗಳು',
    'No upcoming events.': 'ಮುಂಬರುವ ಕಾರ್ಯಕ್ರಮಗಳಿಲ್ಲ.', 'All events': 'ಎಲ್ಲಾ ಕಾರ್ಯಕ್ರಮಗಳು', 'The centre may discuss follow-up with you. This is not a diagnosis.': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ ಕುರಿತು ಕೇಂದ್ರವು ನಿಮ್ಮೊಂದಿಗೆ ಚರ್ಚಿಸಬಹುದು. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    'Today': 'ಇಂದು', 'Not marked yet': 'ಇನ್ನೂ ಗುರುತಿಸಿಲ್ಲ', 'Latest growth': 'ಇತ್ತೀಚಿನ ಬೆಳವಣಿಗೆ ದಾಖಲಾತಿ', "Today's food menu": 'ಇಂದಿನ ಆಹಾರ ಮೆನು',
    'Upcoming parent meetings': 'ಮುಂಬರುವ ಪೋಷಕರ ಸಭೆಗಳು', 'Recent learning activities': 'ಇತ್ತೀಚಿನ ಕಲಿಕಾ ಚಟುವಟಿಕೆಗಳು', 'See all': 'ಎಲ್ಲವನ್ನೂ ನೋಡಿ', 'done': 'ಪೂರ್ಣವಾಗಿದೆ',
    'Parent resources': 'ಪೋಷಕರ ಸಂಪನ್ಮೂಲಗಳು', 'Early Childhood Learning': 'ಬಾಲ್ಯಾರಂಭದ ಕಲಿಕೆ', 'Nutrition and Health Awareness': 'ಪೌಷ್ಟಿಕತೆ ಮತ್ತು ಆರೋಗ್ಯ ಜಾಗೃತಿ',
    'Our Services': 'ನಮ್ಮ ಸೇವೆಗಳು', 'Child management': 'ಮಕ್ಕಳ ನಿರ್ವಹಣೆ', 'Attendance management': 'ಹಾಜರಾತಿ ನಿರ್ವಹಣೆ', 'Nutrition management': 'ಪೌಷ್ಟಿಕತೆ ನಿರ್ವಹಣೆ',
    'Growth monitoring': 'ಬೆಳವಣಿಗೆ ಮೇಲ್ವಿಚಾರಣೆ', 'Early learning activities': 'ಆರಂಭಿಕ ಕಲಿಕಾ ಚಟುವಟಿಕೆಗಳು', 'Parent communication': 'ಪೋಷಕರ ಸಂಪರ್ಕ', 'Inventory management': 'ದಾಸ್ತಾನು ನಿರ್ವಹಣೆ',
    'Entrepreneurship & Business Model': 'ಉದ್ಯಮಶೀಲತೆ ಮತ್ತು ವ್ಯವಹಾರ ಮಾದರಿ', 'Manual record maintenance': 'ಕೈಯಾರೆ ದಾಖಲೆ ನಿರ್ವಹಣೆ',
    'Difficulty monitoring attendance': 'ಹಾಜರಾತಿ ಮೇಲ್ವಿಚಾರಣೆಯ ತೊಂದರೆ', 'Difficulty tracking food distribution': 'ಆಹಾರ ವಿತರಣೆ ದಾಖಲಿಸುವ ತೊಂದರೆ',
    'Limited digital communication with parents': 'ಪೋಷಕರೊಂದಿಗೆ ಸೀಮಿತ ಡಿಜಿಟಲ್ ಸಂಪರ್ಕ', 'Inventory management challenges': 'ದಾಸ್ತಾನು ನಿರ್ವಹಣೆಯ ಸವಾಲುಗಳು',
    'Limited organised digital learning resources': 'ಸಂಘಟಿತ ಡಿಜಿಟಲ್ ಕಲಿಕಾ ಸಂಪನ್ಮೂಲಗಳ ಕೊರತೆ',
    'A centralised platform that simplifies daily operations and improves communication between workers, parents and administrators.': 'ದೈನಂದಿನ ಕೆಲಸವನ್ನು ಸರಳಗೊಳಿಸಿ ಕಾರ್ಯಕರ್ತೆಯರು, ಪೋಷಕರು ಮತ್ತು ನಿರ್ವಾಹಕರ ನಡುವಿನ ಸಂಪರ್ಕವನ್ನು ಉತ್ತಮಗೊಳಿಸುವ ಏಕೀಕೃತ ವೇದಿಕೆ.',
    'Saves time and reduces paperwork': 'ಸಮಯ ಉಳಿಸಿ ದಾಖಲೆ ಕೆಲಸ ಕಡಿಮೆ ಮಾಡುತ್ತದೆ', 'Better records and simple attendance': 'ಉತ್ತಮ ದಾಖಲೆಗಳು ಮತ್ತು ಸರಳ ಹಾಜರಾತಿ',
    'Inventory monitoring and organised reports': 'ದಾಸ್ತಾನು ಮೇಲ್ವಿಚಾರಣೆ ಮತ್ತು ವ್ಯವಸ್ಥಿತ ವರದಿಗಳು', 'Parent communication and community participation': 'ಪೋಷಕರ ಸಂಪರ್ಕ ಮತ್ತು ಸಮುದಾಯದ ಭಾಗವಹಿಸುವಿಕೆ',
    'Affordable institutional subscriptions': 'ಕೈಗೆಟುಕುವ ಸಂಸ್ಥಾ ಚಂದಾದಾರಿಕೆಗಳು', 'NGO and CSR partnerships': 'NGO ಮತ್ತು CSR ಪಾಲುದಾರಿಕೆಗಳು',
    'Sponsored educational kits and resources': 'ಪ್ರಾಯೋಜಿತ ಶೈಕ್ಷಣಿಕ ಕಿಟ್‌ಗಳು ಮತ್ತು ಸಂಪನ್ಮೂಲಗಳು', 'Community-supported programmes': 'ಸಮುದಾಯ ಬೆಂಬಲಿತ ಕಾರ್ಯಕ್ರಮಗಳು',
    'Optional training and implementation services': 'ಐಚ್ಛಿಕ ತರಬೇತಿ ಮತ್ತು ಅನುಷ್ಠಾನ ಸೇವೆಗಳು', 'Essential child-welfare services and information are never behind a paywall.': 'ಮಕ್ಕಳ ಕಲ್ಯಾಣದ ಅಗತ್ಯ ಸೇವೆಗಳು ಮತ್ತು ಮಾಹಿತಿ ಯಾವತ್ತೂ ಶುಲ್ಕದ ಹಿಂದೆ ಇರುವುದಿಲ್ಲ.',
    'Cloud hosting and backups': 'ಕ್ಲೌಡ್ ಹೋಸ್ಟಿಂಗ್ ಮತ್ತು ಬ್ಯಾಕಪ್‌ಗಳು', 'Development and maintenance': 'ಅಭಿವೃದ್ಧಿ ಮತ್ತು ನಿರ್ವಹಣೆ',
    'Support and training staff': 'ಬೆಂಬಲ ಮತ್ತು ತರಬೇತಿ ಸಿಬ್ಬಂದಿ', 'Security reviews': 'ಭದ್ರತಾ ಪರಿಶೀಲನೆಗಳು', 'Pilot with a few centres, publish impact numbers': 'ಕೆಲವು ಕೇಂದ್ರಗಳಲ್ಲಿ ಪ್ರಾಯೋಗಿಕವಾಗಿ ಬಳಸಿ, ಪರಿಣಾಮದ ಅಂಕಿಅಂಶಗಳನ್ನು ಪ್ರಕಟಿಸಿ',
    'NGO and CSR networks, local workshops': 'NGO ಮತ್ತು CSR ಜಾಲಗಳು, ಸ್ಥಳೀಯ ಕಾರ್ಯಾಗಾರಗಳು', 'Add regional languages and mobile app later': 'ಮುಂದೆ ಪ್ರಾದೇಶಿಕ ಭಾಷೆಗಳು ಮತ್ತು ಮೊಬೈಲ್ ಆ್ಯಪ್ ಸೇರಿಸಿ',
    'Problem': 'ಸಮಸ್ಯೆ', 'Strengths': 'ಸಾಮರ್ಥ್ಯಗಳು', 'Weaknesses': 'ದೌರ್ಬಲ್ಯಗಳು', 'Opportunities': 'ಅವಕಾಶಗಳು', 'Threats': 'ಅಪಾಯಗಳು',
    'All people, centres and records are fictional sample data.': 'ಎಲ್ಲ ವ್ಯಕ್ತಿಗಳು, ಕೇಂದ್ರಗಳು ಮತ್ತು ದಾಖಲೆಗಳು ಕಾಲ್ಪನಿಕ ಮಾದರಿ ಮಾಹಿತಿ.',
    'Disable this page with DEMO_MODE=0 before real use.': 'ನೈಜ ಬಳಕೆಗೆ ಮೊದಲು DEMO_MODE=0 ಬಳಸಿ ಈ ಪುಟವನ್ನು ನಿಷ್ಕ್ರಿಯಗೊಳಿಸಿ.',
    'All centres': 'ಎಲ್ಲಾ ಕೇಂದ್ರಗಳು', 'Centre AWC-001': 'ಕೇಂದ್ರ AWC-001', 'Approved volunteer': 'ಅನುಮೋದಿತ ಸ್ವಯಂಸೇವಕ', 'pending applicant': 'ಬಾಕಿ ಇರುವ ಅರ್ಜಿದಾರ',
    'Saves time, reduces paperwork, improves records, and supports community participation, while essential child-welfare information stays free for families.': 'ಸಮಯ ಉಳಿಸಿ, ದಾಖಲೆ ಕೆಲಸ ಕಡಿಮೆ ಮಾಡಿ, ಮಾಹಿತಿಯನ್ನು ಉತ್ತಮಗೊಳಿಸಿ, ಸಮುದಾಯದ ಭಾಗವಹಿಸುವಿಕೆಗೆ ಬೆಂಬಲ ನೀಡುತ್ತದೆ. ಮಕ್ಕಳ ಕಲ್ಯಾಣದ ಅಗತ್ಯ ಮಾಹಿತಿ ಕುಟುಂಬಗಳಿಗೆ ಉಚಿತ.',
    'Low stock:': 'ಕಡಿಮೆ ದಾಸ್ತಾನು:', 'Measurement overdue:': 'ಅಳತೆ ದಾಖಲಿಸುವ ಅವಧಿ ಮೀರಿದೆ:', 'pending parent queries': 'ಪೋಷಕರ ಮನವಿಗಳು ಬಾಕಿಯಿವೆ',
    'Please wait...': 'ದಯವಿಟ್ಟು ಕಾಯಿರಿ...', 'Select language': 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ', 'Add': 'ಸೇರಿಸಿ',
    'Language': 'ಭಾಷೆ', 'All demo data is fictional. ·': 'ಡೆಮೋದಲ್ಲಿನ ಎಲ್ಲ ಮಾಹಿತಿಯೂ ಕಾಲ್ಪನಿಕವಾಗಿದೆ. ·', '(fictional)': '(ಕಾಲ್ಪನಿಕ)',
    'Early learning': 'ಆರಂಭಿಕ ಕಲಿಕೆ', 'Business model': 'ವ್ಯವಹಾರ ಮಾದರಿ', 'Capability': 'ಸಾಮರ್ಥ್ಯ', 'Volunteers registered': 'ನೋಂದಾಯಿತ ಸ್ವಯಂಸೇವಕರು',
    'Items': 'ಸಾಮಗ್ರಿಗಳು', 'Reply from centre': 'ಕೇಂದ್ರದ ಪ್ರತ್ಯುತ್ತರ', 'You': 'ನೀವು', 'Attendance today': 'ಇಂದಿನ ಹಾಜರಾತಿ',
    '+ Add centre': '+ ಕೇಂದ್ರ ಸೇರಿಸಿ', '+ Create user': '+ ಬಳಕೆದಾರರನ್ನು ರಚಿಸಿ', '+ New announcement': '+ ಹೊಸ ಸೂಚನೆ',
    '+ Schedule event': '+ ಕಾರ್ಯಕ್ರಮ ನಿಗದಿಪಡಿಸಿ', '+ New donation': '+ ಹೊಸ ದೇಣಿಗೆ',
    'Food supplies': 'ಆಹಾರ ಸಾಮಗ್ರಿಗಳು', 'Hygiene products': 'ಸ್ವಚ್ಛತಾ ಉತ್ಪನ್ನಗಳು', 'Cleaning materials': 'ಸ್ವಚ್ಛತಾ ಸಾಮಗ್ರಿಗಳು',
    'Other essential supplies': 'ಇತರೆ ಅಗತ್ಯ ಸಾಮಗ್ರಿಗಳು', 'Counting': 'ಎಣಿಕೆ', 'Alphabet': 'ಅಕ್ಷರಗಳು', 'Rhymes and songs': 'ಪದ್ಯಗಳು ಮತ್ತು ಹಾಡುಗಳು',
    'Indoor activity': 'ಒಳಾಂಗಣ ಚಟುವಟಿಕೆ', 'Outdoor activity': 'ಹೊರಾಂಗಣ ಚಟುವಟಿಕೆ', 'Community initiative': 'ಸಮುದಾಯದ ಉಪಕ್ರಮ',
    'Too many failed attempts. Try again in a few minutes.': 'ಹಲವು ಬಾರಿ ತಪ್ಪು ಪ್ರಯತ್ನವಾಗಿದೆ. ಕೆಲವು ನಿಮಿಷಗಳ ನಂತರ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
    'This account is not active. Please contact the administrator.': 'ಈ ಖಾತೆ ಸಕ್ರಿಯವಾಗಿಲ್ಲ. ದಯವಿಟ್ಟು ನಿರ್ವಾಹಕರನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'Invalid username or password.': 'ಬಳಕೆದಾರ ಹೆಸರು ಅಥವಾ ಪಾಸ್‌ವರ್ಡ್ ಸರಿಯಾಗಿಲ್ಲ.', 'You have been logged out.': 'ನೀವು ಲಾಗ್‌ಔಟ್ ಆಗಿದ್ದೀರಿ.',
    'Password updated.': 'ಪಾಸ್‌ವರ್ಡ್ ನವೀಕರಿಸಲಾಗಿದೆ.', 'Attendance summary': 'ಹಾಜರಾತಿ ಸಾರಾಂಶ', 'Monthly Summary': 'ಮಾಸಿಕ ಸಾರಾಂಶ', 'Yearly Summary': 'ವಾರ್ಷಿಕ ಸಾರಾಂಶ',
    'Not enough stock:': 'ಸಾಕಷ್ಟು ದಾಸ್ತಾನು ಇಲ್ಲ:', 'Available': 'ಲಭ್ಯವಿದೆ', 'The centre may discuss follow-up with you. This is not a diagnosis.': 'ಮುಂದಿನ ಪರಿಶೀಲನೆ ಕುರಿತು ಕೇಂದ್ರವು ನಿಮ್ಮೊಂದಿಗೆ ಚರ್ಚಿಸಬಹುದು. ಇದು ವೈದ್ಯಕೀಯ ರೋಗನಿರ್ಣಯವಲ್ಲ.',
    'admin': 'ನಿರ್ವಾಹಕರು', 'worker': 'ಕಾರ್ಯಕರ್ತೆ', 'parent': 'ಪೋಷಕರು', 'community': 'ಸಮುದಾಯ',
    'Demo mode: see': 'ಡೆಮೋ ಮೋಡ್: ವೀಕ್ಷಿಸಿ', 'demo logins': 'ಡೆಮೋ ಲಾಗಿನ್ ವಿವರಗಳು', '(fictional data).': '(ಕಾಲ್ಪನಿಕ ಮಾಹಿತಿ).',
    'Welcome to Smart Anganwadi': 'ಸ್ಮಾರ್ಟ್ ಅಂಗನವಾಡಿಗೆ ಸ್ವಾಗತ',
    "You can see your child's attendance, growth, menus and activities here.": 'ನಿಮ್ಮ ಮಗುವಿನ ಹಾಜರಾತಿ, ಬೆಳವಣಿಗೆ, ಮೆನು ಮತ್ತು ಚಟುವಟಿಕೆಗಳನ್ನು ಇಲ್ಲಿ ನೋಡಬಹುದು.',
    'To reduce paperwork so workers can spend more time with children, and to keep families informed.': 'ಕಾರ್ಯಕರ್ತೆಯರು ಮಕ್ಕಳೊಂದಿಗೆ ಹೆಚ್ಚು ಸಮಯ ಕಳೆಯಲು ದಾಖಲೆ ಕೆಲಸವನ್ನು ಕಡಿಮೆ ಮಾಡಿ, ಕುಟುಂಬಗಳಿಗೆ ಅಗತ್ಯ ಮಾಹಿತಿ ತಲುಪಿಸುವುದು.',
    'Target market': 'ಗುರಿ ಮಾರುಕಟ್ಟೆ', 'Anganwadi centres, NGOs, CSR organisations, community organisations, institutional partners and relevant government departments.': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು, NGOಗಳು, CSR ಸಂಸ್ಥೆಗಳು, ಸಮುದಾಯ ಸಂಘಟನೆಗಳು, ಸಂಸ್ಥಾ ಪಾಲುದಾರರು ಮತ್ತು ಸಂಬಂಧಿತ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳು.',
    'Problem': 'ಸಮಸ್ಯೆ', 'Manual record maintenance': 'ಕೈಯಾರೆ ದಾಖಲೆ ನಿರ್ವಹಣೆ', 'Difficulty monitoring attendance': 'ಹಾಜರಾತಿ ಮೇಲ್ವಿಚಾರಣೆಯ ತೊಂದರೆ',
    'Difficulty tracking food distribution': 'ಆಹಾರ ವಿತರಣೆ ದಾಖಲಿಸುವ ತೊಂದರೆ', 'Limited digital communication with parents': 'ಪೋಷಕರೊಂದಿಗೆ ಸೀಮಿತ ಡಿಜಿಟಲ್ ಸಂಪರ್ಕ',
    'Inventory management challenges': 'ದಾಸ್ತಾನು ನಿರ್ವಹಣೆಯ ಸವಾಲುಗಳು', 'Time-consuming monthly reports': 'ಹೆಚ್ಚು ಸಮಯ ತೆಗೆದುಕೊಳ್ಳುವ ಮಾಸಿಕ ವರದಿಗಳು',
    'Limited organised digital learning resources': 'ಸಂಘಟಿತ ಡಿಜಿಟಲ್ ಕಲಿಕಾ ಸಂಪನ್ಮೂಲಗಳ ಕೊರತೆ',
    'Less paperwork, accurate records, instant reports, better parent communication': 'ಕಡಿಮೆ ದಾಖಲೆ ಕೆಲಸ, ನಿಖರ ಮಾಹಿತಿ, ತ್ವರಿತ ವರದಿಗಳು ಮತ್ತು ಉತ್ತಮ ಪೋಷಕರ ಸಂಪರ್ಕ',
    'Software development, onboarding, training, support': 'ಸಾಫ್ಟ್‌ವೇರ್ ಅಭಿವೃದ್ಧಿ, ಆರಂಭಿಕ ಸಿದ್ಧತೆ, ತರಬೇತಿ ಮತ್ತು ಬೆಂಬಲ',
    'Onboarding workshops, helpdesk, community of practice': 'ಆರಂಭಿಕ ಕಾರ್ಯಾಗಾರಗಳು, ಸಹಾಯವಾಣಿ ಮತ್ತು ಅಭ್ಯಾಸ ಸಮುದಾಯ',
    'Anganwadi centres, NGOs, CSR programmes, institutional partners': 'ಅಂಗನವಾಡಿ ಕೇಂದ್ರಗಳು, NGOಗಳು, CSR ಕಾರ್ಯಕ್ರಮಗಳು ಮತ್ತು ಸಂಸ್ಥಾ ಪಾಲುದಾರರು',
    'Platform, secure hosting, trainers, volunteers': 'ವೇದಿಕೆ, ಸುರಕ್ಷಿತ ಹೋಸ್ಟಿಂಗ್, ತರಬೇತುದಾರರು ಮತ್ತು ಸ್ವಯಂಸೇವಕರು',
    'NGO networks, workshops, partnerships, word of mouth': 'NGO ಜಾಲಗಳು, ಕಾರ್ಯಾಗಾರಗಳು, ಪಾಲುದಾರಿಕೆಗಳು ಮತ್ತು ಮೌಖಿಕ ಪ್ರಚಾರ',
    'Hosting, development, support staff, training, security audits': 'ಹೋಸ್ಟಿಂಗ್, ಅಭಿವೃದ್ಧಿ, ಬೆಂಬಲ ಸಿಬ್ಬಂದಿ, ತರಬೇತಿ ಮತ್ತು ಭದ್ರತಾ ಪರಿಶೀಲನೆ',
    'Institutional subscriptions, NGO/CSR partnerships, sponsored kits, training services': 'ಸಂಸ್ಥಾ ಚಂದಾದಾರಿಕೆಗಳು, NGO/CSR ಪಾಲುದಾರಿಕೆಗಳು, ಪ್ರಾಯೋಜಿತ ಕಿಟ್‌ಗಳು ಮತ್ತು ತರಬೇತಿ ಸೇವೆಗಳು',
    'Simple, role-based design': 'ಸರಳ, ಪಾತ್ರಾಧಾರಿತ ವಿನ್ಯಾಸ', 'Strict parent-child privacy': 'ಪೋಷಕ-ಮಕ್ಕಳ ಮಾಹಿತಿಯ ಕಟ್ಟುನಿಟ್ಟಿನ ಗೌಪ್ಯತೆ',
    'Low-cost web technology': 'ಕಡಿಮೆ ವೆಚ್ಚದ ವೆಬ್ ತಂತ್ರಜ್ಞಾನ', 'Needs internet access': 'ಇಂಟರ್ನೆಟ್ ಸಂಪರ್ಕ ಅಗತ್ಯ',
    'Workers need digital training': 'ಕಾರ್ಯಕರ್ತೆಯರಿಗೆ ಡಿಜಿಟಲ್ ತರಬೇತಿ ಅಗತ್ಯ', 'Small initial team': 'ಆರಂಭದಲ್ಲಿ ಸಣ್ಣ ತಂಡ',
    'CSR funding': 'CSR ನಿಧಿ', 'NGO partnerships': 'NGO ಪಾಲುದಾರಿಕೆಗಳು', 'Growing digital adoption': 'ಡಿಜಿಟಲ್ ಬಳಕೆ ಹೆಚ್ಚಳ',
    'Data protection obligations': 'ಮಾಹಿತಿ ರಕ್ಷಣೆಯ ಹೊಣೆಗಾರಿಕೆಗಳು', 'Competing official systems': 'ಸ್ಪರ್ಧಾತ್ಮಕ ಅಧಿಕೃತ ವ್ಯವಸ್ಥೆಗಳು', 'Funding dependence': 'ನಿಧಿಯ ಮೇಲಿನ ಅವಲಂಬನೆ',
    'Multi-centre design scales to districts; migrate SQLite to PostgreSQL': 'ಬಹು-ಕೇಂದ್ರ ವಿನ್ಯಾಸವನ್ನು ಜಿಲ್ಲೆಗಳಿಗೆ ವಿಸ್ತರಿಸಬಹುದು; SQLite ಇಂದ PostgreSQL ಗೆ ವರ್ಗಾಯಿಸಬಹುದು',
    'Low stock:': 'ಕಡಿಮೆ ದಾಸ್ತಾನು:', 'Measurement overdue:': 'ಅಳತೆ ದಾಖಲಿಸುವ ಅವಧಿ ಮೀರಿದೆ:', 'pending parent queries': 'ಪೋಷಕರ ಮನವಿಗಳು ಬಾಕಿಯಿವೆ',
    'pending stock requests': 'ಬಾಕಿ ಇರುವ ದಾಸ್ತಾನು ಬೇಡಿಕೆಗಳು', 'centres with low inventory': 'ಕಡಿಮೆ ದಾಸ್ತಾನು ಇರುವ ಕೇಂದ್ರಗಳು',
    'volunteer /': 'ಸ್ವಯಂಸೇವಕ /', 'donation approvals': 'ದೇಣಿಗೆ ಅನುಮೋದನೆಗಳು',
    'Volunteer / donation approvals': 'ಸ್ವಯಂಸೇವಕ / ದೇಣಿಗೆ ಅನುಮೋದನೆಗಳು', 'Items': 'ಸಾಮಗ್ರಿಗಳು', 'Capability': 'ಸಾಮರ್ಥ್ಯ',
    'Volunteers registered': 'ನೋಂದಾಯಿತ ಸ್ವಯಂಸೇವಕರು', 'Reply from centre': 'ಕೇಂದ್ರದ ಪ್ರತ್ಯುತ್ತರ', 'You': 'ನೀವು',
    'All present': 'ಎಲ್ಲರೂ ಹಾಜರು', 'All absent': 'ಎಲ್ಲರೂ ಗೈರುಹಾಜರು', 'Save attendance': 'ಹಾಜರಾತಿ ಉಳಿಸಿ',
    'This date is older than 7 days. Changes need administrator authorisation. Showing read-only.': 'ಈ ದಿನಾಂಕ 7 ದಿನಗಳಿಗಿಂತ ಹಳೆಯದು. ಬದಲಾವಣೆಗೆ ನಿರ್ವಾಹಕರ ಅನುಮತಿ ಅಗತ್ಯ. ಓದಲು ಮಾತ್ರ ತೋರಿಸಲಾಗಿದೆ.',
    'Attendance cannot be marked for a future date.': 'ಭವಿಷ್ಯದ ದಿನಾಂಕಕ್ಕೆ ಹಾಜರಾತಿ ಗುರುತಿಸಲು ಸಾಧ್ಯವಿಲ್ಲ.',
    'Attendance older than 7 days can only be changed by an administrator.': '7 ದಿನಗಳಿಗಿಂತ ಹಳೆಯ ಹಾಜರಾತಿಯನ್ನು ನಿರ್ವಾಹಕರು ಮಾತ್ರ ಬದಲಾಯಿಸಬಹುದು.',
    'Weekly menu (date = week start)': 'ವಾರದ ಮೆನು (ದಿನಾಂಕ = ವಾರದ ಆರಂಭ)', 'Take-home ration': 'ಮನೆಗೆ ಕೊಂಡೊಯ್ಯುವ ಪಡಿತರ',
    'Menu saved. Parents can see it on their dashboard.': 'ಮೆನು ಉಳಿಸಲಾಗಿದೆ. ಪೋಷಕರು ತಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಇದನ್ನು ನೋಡಬಹುದು.',
    'Distributed quantity cannot exceed the quantity available.': 'ವಿತರಿಸಿದ ಪ್ರಮಾಣವು ಲಭ್ಯವಿರುವ ಪ್ರಮಾಣಕ್ಕಿಂತ ಹೆಚ್ಚಿರಬಾರದು.',
    'Children served cannot exceed the number of enrolled children.': 'ಸೇವೆಯಾದ ಮಕ್ಕಳ ಸಂಖ್ಯೆ ನೋಂದಾಯಿತ ಮಕ್ಕಳನ್ನು ಮೀರಬಾರದು.',
    'Your request has been sent to the centre.': 'ನಿಮ್ಮ ಮನವಿಯನ್ನು ಕೇಂದ್ರಕ್ಕೆ ಕಳುಹಿಸಲಾಗಿದೆ.',
    'Thank you! Your donation offer was submitted for approval.': 'ಧನ್ಯವಾದಗಳು! ನಿಮ್ಮ ದೇಣಿಗೆ ಪ್ರಸ್ತಾವನೆಯನ್ನು ಅನುಮೋದನೆಗಾಗಿ ಸಲ್ಲಿಸಲಾಗಿದೆ.',
    'Application submitted. An administrator will review it.': 'ಅರ್ಜಿ ಸಲ್ಲಿಸಲಾಗಿದೆ. ನಿರ್ವಾಹಕರು ಅದನ್ನು ಪರಿಶೀಲಿಸುತ್ತಾರೆ.',
    'New donation offered': 'ಹೊಸ ದೇಣಿಗೆ ಪ್ರಸ್ತಾಪಿಸಲಾಗಿದೆ', 'New volunteer application': 'ಹೊಸ ಸ್ವಯಂಸೇವಕ ಅರ್ಜಿ',
    'New partnership proposal': 'ಹೊಸ ಪಾಲುದಾರಿಕೆ ಪ್ರಸ್ತಾವನೆ', 'New stock request': 'ಹೊಸ ದಾಸ್ತಾನು ಬೇಡಿಕೆ',
    'This item has already been decided.': 'ಈ ವಿಷಯದ ಕುರಿತು ಈಗಾಗಲೇ ನಿರ್ಧಾರ ತೆಗೆದುಕೊಳ್ಳಲಾಗಿದೆ.',
    'Centre added.': 'ಕೇಂದ್ರವನ್ನು ಸೇರಿಸಲಾಗಿದೆ.', 'Centre updated.': 'ಕೇಂದ್ರದ ವಿವರ ನವೀಕರಿಸಲಾಗಿದೆ.', 'Account status updated.': 'ಖಾತೆಯ ಸ್ಥಿತಿ ನವೀಕರಿಸಲಾಗಿದೆ.',
    'Please contact your Anganwadi worker if this is a mistake.': 'ಇದು ತಪ್ಪಾಗಿದ್ದರೆ ದಯವಿಟ್ಟು ನಿಮ್ಮ ಅಂಗನವಾಡಿ ಕಾರ್ಯಕರ್ತೆಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    'A community member applied to volunteer.': 'ಸಮುದಾಯದ ಸದಸ್ಯರೊಬ್ಬರು ಸ್ವಯಂಸೇವಕರಾಗಲು ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ್ದಾರೆ.',
    'Stock almost finished': 'ದಾಸ್ತಾನು ಬಹುತೇಕ ಮುಗಿದಿದೆ', 'Educational materials': 'ಶೈಕ್ಷಣಿಕ ಸಾಮಗ್ರಿಗಳು',
  });

  const en = Object.fromEntries(Object.keys(kn).map((key) => [key, key]));
  const catalogs = { en, kn };
  const dynamicPatterns = [
    [/^Welcome, (.+)$/, (_, name) => `ಸ್ವಾಗತ, ${name}`],
    [/^Attendance: (.+)$/, (_, name) => `ಹಾಜರಾತಿ: ${name}`],
    [/^Monthly attendance summary: (.+)$/, (_, period) => `ಮಾಸಿಕ ಹಾಜರಾತಿ ಸಾರಾಂಶ: ${period}`],
    [/^Record completion: (.+)$/, (_, title) => `ಪೂರ್ಣಗೊಳಿಸಿದುದನ್ನು ದಾಖಲಿಸಿ: ${title}`],
    [/^Edit user: (.+)$/, (_, name) => `ಬಳಕೆದಾರರ ವಿವರ ತಿದ್ದುಪಡಿ: ${name}`],
    [/^Reply to: (.+)$/, (_, subject) => `ಇದಕ್ಕೆ ಪ್ರತ್ಯುತ್ತರ: ${subject}`],
    [/^Message: (.+)$/, (_, message) => `ಸಂದೇಶ: ${message}`],
    [/^Week of (.+)$/, (_, date) => `ವಾರದ ಆರಂಭ: ${date}`],
    [/^Low stock: (.+)$/, (_, item) => `ಕಡಿಮೆ ದಾಸ್ತಾನು: ${item}`],
    [/^Measurement overdue: (.+)$/, (_, child) => `ಅಳತೆ ದಾಖಲಿಸುವ ಅವಧಿ ಮೀರಿದೆ: ${child}`],
    [/^(.+) pending parent queries$/, (_, count) => `${count} ಪೋಷಕರ ಮನವಿಗಳು ಬಾಕಿಯಿವೆ`],
    [/^(.+) children$/, (_, count) => `${count} ಮಕ್ಕಳು`],
    [/^(.+) is required\.$/, (_, label) => `${translatePhrase(label, 'kn')} ಕಡ್ಡಾಯವಾಗಿದೆ.`],
    [/^(.+) is too long\.$/, (_, label) => `${translatePhrase(label, 'kn')} ತುಂಬಾ ಉದ್ದವಾಗಿದೆ.`],
    [/^(.+) must be a valid date\.$/, (_, label) => `${translatePhrase(label, 'kn')} ಮಾನ್ಯ ದಿನಾಂಕವಾಗಿರಬೇಕು.`],
    [/^(.+) must be a valid phone number\.$/, (_, label) => `${translatePhrase(label, 'kn')} ಮಾನ್ಯ ದೂರವಾಣಿ ಸಂಖ್ಯೆಯಾಗಿರಬೇಕು.`],
    [/^(.+) must be a number\.$/, (_, label) => `${translatePhrase(label, 'kn')} ಸಂಖ್ಯೆಯಾಗಿರಬೇಕು.`],
    [/^Invalid choice for (.+)\.$/, (_, label) => `${translatePhrase(label, 'kn')}ಗೆ ಅಮಾನ್ಯ ಆಯ್ಕೆ.`],
    [/^(.+) must be between (.+) and (.+)\.$/, (_, label, min, max) => `${translatePhrase(label, 'kn')} ${min} ಮತ್ತು ${max}ರ ನಡುವೆ ಇರಬೇಕು.`],
    [/^(.+) on (.+)$/, (_, title, date) => `${title} - ${date}`],
    [/^New parent (.+)$/, (_, type) => `ಹೊಸ ಪೋಷಕರ ${translatePhrase(type, 'kn')}`],
    [/^Your (.+) has a reply$/, (_, label) => `ನಿಮ್ಮ ${translatePhrase(label, 'kn')}ಗೆ ಪ್ರತ್ಯುತ್ತರ ಬಂದಿದೆ`],
    [/^Your (.+) has been (.+)\.$/, (_, label, action) => `ನಿಮ್ಮ ${translatePhrase(label, 'kn')} ${translatePhrase(action, 'kn')}.`],
    [/^(.+) account created\. Share the temporary password securely\.$/, (_, role) => `${translatePhrase(role, 'kn')} ಖಾತೆ ರಚಿಸಲಾಗಿದೆ. ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್ ಅನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಹಂಚಿಕೊಳ್ಳಿ.`],
    [/^Temporary password for (.+): (.+)  \(shown once; user must change it at next login\)$/, (_, username, password) => `${username} ಅವರ ತಾತ್ಕಾಲಿಕ ಪಾಸ್‌ವರ್ಡ್: ${password} (ಒಮ್ಮೆ ಮಾತ್ರ ತೋರಿಸಲಾಗುತ್ತದೆ; ಮುಂದಿನ ಲಾಗಿನ್‌ನಲ್ಲಿ ಬದಲಾಯಿಸಬೇಕು)`],
    [/^(.+) was marked absent on (.+)$/, (_, name, date) => `${name} ಅವರನ್ನು ${date}ರಂದು ಗೈರುಹಾಜರು ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ`],
    [/^(.+) x (.+) requested\.$/, (_, item, quantity) => `${item} x ${quantity} ಕೋರಲಾಗಿದೆ.`],
  ];

  function translatePhrase(value, language) {
    if (language === 'kn' && Object.prototype.hasOwnProperty.call(kn, value)) return kn[value];
    if (language !== 'kn') return value;
    const filterMatch = value.match(/^(.+): all$/);
    if (filterMatch) return `${translatePhrase(filterMatch[1], 'kn')}: ಎಲ್ಲಾ`;
    const stockMatch = value.match(/^Not enough stock: only (.+) available\.$/);
    if (stockMatch) return `ಸಾಕಷ್ಟು ದಾಸ್ತಾನು ಇಲ್ಲ: ${stockMatch[1]} ಮಾತ್ರ ಲಭ್ಯವಿದೆ.`;
    const editMatch = value.match(/^Edit (.+)$/);
    if (editMatch) return `ತಿದ್ದುಪಡಿ: ${editMatch[1]}`;
    const leftMatch = value.match(/^\((\d+) left\)$/);
    if (leftMatch) return `(ಇನ್ನೂ ${leftMatch[1]})`;
    const markAttendance = value.match(/^Mark attendance \((\d+) left\)$/);
    if (markAttendance) return `ಹಾಜರಾತಿ ಗುರುತಿಸಿ (ಇನ್ನೂ ${markAttendance[1]})`;
    for (const [pattern, render] of dynamicPatterns) {
      const match = value.match(pattern);
      if (match) return render(...match);
    }
    return value;
  }

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const originalCharts = new WeakMap();
  const attributes = ['placeholder', 'title', 'aria-label', 'alt', 'data-confirm'];

  function translateTextNode(node, language) {
    let state = originalText.get(node);
    if (!state) {
      state = { source: node.nodeValue, rendered: node.nodeValue };
      originalText.set(node, state);
    } else if (node.nodeValue !== state.rendered) {
      state.source = node.nodeValue;
    }
    const source = state.source;
    const leading = source.match(/^\s*/)[0];
    const trailing = source.match(/\s*$/)[0];
    const phrase = source.trim();
    if (!phrase) return;
    const result = `${leading}${translatePhrase(phrase, language)}${trailing}`;
    if (node.nodeValue !== result) node.nodeValue = result;
    state.rendered = result;
  }

  function translateAttributes(element, language) {
    let originals = originalAttributes.get(element);
    if (!originals) {
      originals = new Map();
      originalAttributes.set(element, originals);
    }
    for (const name of attributes) {
      if (!element.hasAttribute(name)) continue;
      if (!originals.has(name)) originals.set(name, element.getAttribute(name));
      const translated = translatePhrase(originals.get(name), language);
      if (element.getAttribute(name) !== translated) element.setAttribute(name, translated);
    }
  }

  function translateCharts(language) {
    if (!window.Chart || !window.Chart.instances) return;
    for (const chart of Object.values(window.Chart.instances)) {
      if (!originalCharts.has(chart)) originalCharts.set(chart, {
        labels: (chart.data.labels || []).slice(),
        datasets: chart.data.datasets.map((dataset) => dataset.label),
      });
      const original = originalCharts.get(chart);
      chart.data.labels = original.labels.map((label) => translatePhrase(String(label), language));
      chart.data.datasets.forEach((dataset, index) => {
        if (original.datasets[index] != null) dataset.label = translatePhrase(String(original.datasets[index]), language);
      });
      chart.update('none');
    }
  }

  function applyLanguage(language) {
    const selected = language === 'kn' ? 'kn' : 'en';
    document.documentElement.lang = selected;
    document.documentElement.dataset.language = selected;
    document.body.classList.toggle('lang-kn', selected === 'kn');
    document.querySelectorAll('[data-language-switcher]').forEach((selector) => {
      selector.value = selected;
      selector.setAttribute('aria-label', selected === 'kn' ? 'ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ' : 'Select language');
    });
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      const parent = node.parentElement;
      if (!parent || parent.closest('script,style,noscript,textarea,[contenteditable="true"],[data-i18n-ignore]')) continue;
      translateTextNode(node, selected);
    }
    document.querySelectorAll('body *').forEach((element) => translateAttributes(element, selected));
    translateCharts(selected);
  }

  function setLanguage(language) {
    const selected = language === 'kn' ? 'kn' : 'en';
    try { localStorage.setItem('sakhi-anganwadi-language', selected); } catch (_) { /* Storage may be disabled. */ }
    applyLanguage(selected);
    document.dispatchEvent(new CustomEvent('sakhi:languagechange', { detail: { language: selected } }));
  }

  document.addEventListener('change', (event) => {
    if (event.target.matches('[data-language-switcher]')) setLanguage(event.target.value);
  });

  const observer = new MutationObserver((mutations) => {
    const language = document.documentElement.dataset.language || 'en';
    for (const mutation of mutations) {
      if (mutation.type === 'characterData') {
        const parent = mutation.target.parentElement;
        if (parent && !parent.closest('script,style,noscript,textarea,[contenteditable="true"],[data-i18n-ignore]')) translateTextNode(mutation.target, language);
      } else {
        mutation.addedNodes.forEach((added) => {
          if (added.nodeType === Node.TEXT_NODE) translateTextNode(added, language);
          else if (added.nodeType === Node.ELEMENT_NODE) {
            const walker = document.createTreeWalker(added, NodeFilter.SHOW_TEXT);
            let text;
            while ((text = walker.nextNode())) {
              if (!text.parentElement.closest('script,style,noscript,textarea,[contenteditable="true"],[data-i18n-ignore]')) translateTextNode(text, language);
            }
            translateAttributes(added, language);
            added.querySelectorAll('*').forEach((element) => translateAttributes(element, language));
          }
        });
      }
    }
  });

  window.SakhiI18n = { catalogs, translatePhrase, setLanguage, applyLanguage };
  let initial = 'en';
  try { if (localStorage.getItem('sakhi-anganwadi-language') === 'kn') initial = 'kn'; } catch (_) { /* Use English if storage is unavailable. */ }
  applyLanguage(initial);
  observer.observe(document.body, { childList: true, characterData: true, subtree: true });
})();