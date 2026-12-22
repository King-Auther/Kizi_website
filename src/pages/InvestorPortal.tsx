import React, { useState } from 'react';
import { FileText, Download, Calendar, Bell, BarChart2, Plus, Home } from 'lucide-react';
import ReactCalendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import './InvestorCalendar.css';
import logo from '../assets/kizi_logo.jpeg';

interface CommitteeMember {
  name: string;
  din: string;
  designation: string;
  role: string;
  dateOfAppointment?: string;
}

interface Committee {
  name: string;
  members: CommitteeMember[];
}

const committeeMembers: Committee[] = [
  {
    name: 'Board of Directors',
    members: [
      {
        name: 'Ms. Kiran Nathani',
        din: '10086860',
        designation: 'Executive Director & CFO',
        role: 'Member',
        dateOfAppointment: '24/03/2023'
      },
      {
        name: 'Mr. Abhishek Nathani',
        din: '10086861',
        designation: 'Non-Executive and Independent Director',
        role: 'Member',
        dateOfAppointment: '24/03/2023'
      },
      {
        name: 'Mr. Ajay Mishra',
        din: '07495905',
        designation: 'Non-Executive Director',
        role: 'Chairman',
        dateOfAppointment: '01/05/2024'
      },
      {
        name: 'Ms. Juhi Sawajani',
        din: '09811893',
        designation: 'Non-Executive Director',
        role: 'Chairman',
        dateOfAppointment: '24/06/2023'
      },
      {
        name: 'Ms. Avani Ashwinkumar Shah',
        din: '09608898',
        designation: 'Non-Executive and Independent Director',
        role: 'Member',
        dateOfAppointment: '24/06/2023'
      }
    ]
  },
  {
    name: 'Key Management Personnel',
    members: [
      {
        name: 'Ms. Kiran Nathani',
        din: 'BTZPS1682R',
        designation: 'Executive Director & CFO',
        role: 'Member',
        dateOfAppointment: '05/07/2023'
      },
      {
        name: 'Ms. Monica Mahaveer Jain',
        din: 'AWKPJ5118N',
        designation: 'Company Secretary',
        role: 'Company Secretary',
        dateOfAppointment: '01/08/2023'
      }
    ]
  },
  {
    name: 'Audit Committee',
    members: [
      {
        name: 'Ms. Juhi Sawajani',
        din: '09811893',
        designation: 'Non-Executive Director',
        role: 'Chairman'
      },
      {
        name: 'Ms. Avani Ashwinkumar Shah',
        din: '09608898',
        designation: 'Executive Director & CFO',
        role: 'Member'
      },
      {
        name: 'Mr. Abhishek Nathani',
        din: '10086861',
        designation: 'Non-Executive and Independent Director',
        role: 'Member'
      }
    ]
  },
  {
    name: 'Stakeholders Relationship Committee',
    members: [
      {
        name: 'Mr. Ajay Mishra',
        din: '07495905',
        designation: 'Non-Executive Director',
        role: 'Chairman'
      },
      {
        name: 'Ms. Kiran Nathani',
        din: '10086860',
        designation: 'Executive Director & CFO',
        role: 'Member'
      },
      {
        name: 'Ms. Avani Ashwinkumar Shah',
        din: '09608898',
        designation: 'Non-Executive and Independent Director',
        role: 'Member'
      }
    ]
  },
  {
    name: 'Nomination and Remuneration Committee',
    members: [
      {
        name: 'Ms. Juhi Sawajani',
        din: '09811893',
        designation: 'Non-Executive Director',
        role: 'Chairman'
      },
      {
        name: 'Ms. Avani Ashwinkumar Shah',
        din: '09608898',
        designation: 'Executive Director & CFO',
        role: 'Member'
      },
      {
        name: 'Mr. Ajay Mishra',
        din: '07495905',
        designation: 'Non-Executive Director',
        role: 'Chairman' 
      }
    ]
  }
];

// Helper to format date as yyyy-mm-dd in local time
const formatDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const InvestorPortal: React.FC = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [calendarDate, setCalendarDate] = useState<Date>(new Date());
  const isAdmin = false; // Set to true to allow adding events

  // Combine all events for the calendar
  const calendarEvents: { date: string; name: string; attachment?: string }[] = [
    // Other events
    {
      date: '2024-09-27',
      name: 'Annual General Meeting: Adoption of Financial Statements and Director Appointments',
      attachment: 'https://www.bseindia.com/XBRLFILES/VTDuplicateUploadDocument/Voting_544221_289202419017_VT.html'
    },
    {
      date: '2024-09-27',
      name: 'AGM Resolution: Appointment of Ms. Kiran Nathani as Director',
      attachment: 'https://www.bseindia.com/XBRLFILES/VTDuplicateUploadDocument/Voting_544221_289202419017_VT.html'
    },
    {
      date: '2024-09-27',
      name: 'AGM Resolution: Appointment of Mr. Ajay Mishra as Non-Executive Director',
      attachment: 'https://www.bseindia.com/XBRLFILES/VTDuplicateUploadDocument/Voting_544221_289202419017_VT.html'
    },
    // Board Meetings
    {
      date: '2026-05-11',
      name: 'Board Meeting: Outcome of Board Meeting',
      attachment: '/pdf_links/Outcome of Board Meeting_11052026_SD.pdf'
    },
    {
      date: '2025-05-28',
      name: 'Board Meeting: FY 2024-25 Results'
    },
    {
      date: '2025-01-13',
      name: 'Board Meeting: Q3 FY 2024-25 General Meeting'
    },
    {
      date: '2024-11-14',
      name: 'Board Meeting: FY 2024-25 Results'
    },
    // Integrated Filings
    {
      date: '2025-01-30',
      name: 'Integrated Filing: Q3 FY 2024-25 (Governance)',
      attachment: 'https://www.bseindia.com/XBRLFILES/ICGIGDuplicateUploadFile/ICGIG_544221_2842025191719_ICGIG.html'
    },
    {
      date: '2025-04-28',
      name: 'Integrated Filing: Q4 FY 2024-25 (Governance)',
      attachment: 'https://www.bseindia.com/XBRLFILES/ICGIGDuplicateUploadFile/ICGIG_544221_2842025191719_ICGIG.html'
    },
    // New Integrated Filings for Finance
    {
      date: '2025-05-29',
      name: 'Integrated Filing: Standalone-Mar-Yearly-2025 (Finance)',
      attachment: 'https://www.bseindia.com/XBRLFILES/IFOtherthanDuplicateUploadDocument/IFOtherthan_544221_295202511363_IFOtherthan.html'
    },
    {
      date: '2025-05-29',
      name: 'Integrated Filing: Standalone-Mar-Hly-2025 (Finance)',
      attachment: 'https://www.bseindia.com/XBRLFILES/IFOtherthanDuplicateUploadDocument/IFOtherthan_544221_295202511363_IFOtherthan.html'
    },
    // Additional Events
    {
      date: '2024-10-15',
      name: 'Investor Conference Call: Q2 FY 2024-25 Results Discussion'
    },
    {
      date: '2025-01-20',
      name: 'Investor Conference Call: Q3 FY 2024-25 Results Discussion'
    },
    {
      date: '2025-04-15',
      name: 'Investor Conference Call: Q4 FY 2024-25 Results Discussion'
    },
    {
      date: '2024-12-20',
      name: 'Analyst Meet: Business Strategy and Growth Plans'
    },
    {
      date: '2025-03-15',
      name: 'Analyst Meet: Annual Performance Review'
    }
  ];

  const [showEventModal, setShowEventModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState<string | null>(formatDate(new Date()));
  const [newEvent, setNewEvent] = useState<{ name: string; attachment: string }>({ name: '', attachment: '' });
  const [events, setEvents] = useState(calendarEvents);

  // PDF files paths
  const pdfFiles = {
    shareholdingPattern: '/shareholding_exl/shareholding_exl/SHAREHOLDING_PATTERN_AS_ON_31.12.2024.pdf',
    prospectus: '/pdf_links/Prospectus.pdf',
    reportSep2024: '/pdf_links/HALF_YEARLY_RESULTS_IST_HALF_FY_2024-25.pdf',
    reportMarch2024: '/pdf_links/ANNUAL_REPORT_KIZI_31.03.2024.pdf',
    reportJune2023: '/pdf_links/For The Period Ended 30 June, 2023.pdf',
    reportMarch2023: '/pdf_links/For The Period Ended 31 March, 2023.pdf',
    whistleBlowerPolicy: '/pdf_links/Whistle_Blower_Policy_57e5872e-49ce-4ebe-8c30-bf619aed5dd9.pdf',
    codeForIndependentDirectors: '/pdf_links/Code_for_Independet_Director_2ed8caea-60d8-4179-8ca4-3f0661e2ce7b.pdf',
    nominationPolicy: '/pdf_links/Nomination_Remuneration_Policy_c12b1c82-b394-471f-b07e-5072faa24ce1.pdf',
    insiderTradingCode: '/pdf_links/Code_of_Internal_Procedure_Conduct_for_Prevention_of_Insider_Trading_13176027-33ae-4bdb-a146-96c44b8eac32.pdf',
    materialEventsPolicy: '/pdf_links/Draft_Policy_on_Determing_the_Material_Events_9c0bb525-0fb0-43d7-8d64-9c5e04934efd.pdf',
    relatedPartyTransactionPolicy: '/pdf_links/Related_Party_Transaction_Policy_2ebc94d8-4f02-48d9-8055-f709eb3f05da.pdf',
    upsiDisclosurePolicy: '/pdf_links/Policy_on_Disclosure_of_UPSI_959006c6-f462-4347-9e10-062e13373845.pdf',
    familiarizationProgram: '/pdf_links/Familarization_Programme_for_ID_19c92f5c-d18a-4fe0-86e0-cd4bf5100955.pdf',
    familiarizationProgramNew: '/pdf_links/Familiarization Program.pdf',
    boardDiversityPolicy: '/pdf_links/Policy_on_Board_diversity_bea25369-2acf-49fe-9f26-251596009aef.pdf',
    codeOfConduct: '/pdf_links/Code_of_conduct_da798e77-4a6a-4ce4-9d60-cf4f05307ae7.pdf',
    performanceEvaluationPolicy: '/pdf_links/Performance_Evaluation_Policy_964831f3-af8b-47be-8b9f-862a931ac7ef.pdf',
    criteriaformakingpayments: '/pdf_links/CRITERIA FOR MAKING PAYMENT TO NON EXECUTIVE DIRECTOR.pdf',
    webArchivalPolicy: '/pdf_links/WEB ARCHIVAL POLICY.pdf',
    preservationOfDocuments: '/pdf_links/Policy  for Preservation of Documents.pdf',
    disclosureOfKMPContact: '/pdf_links/DISCLOSURE OF CONTACT DISCLOSURE OF KMP.pdf',
    disclosureofContactDetails: '/pdf_links/DISCLOSURE OF CONTACT DISCLOSURE OF KMP.pdf',
    webarchivepolicy: '/pdf_links/Web_Archive_Policy_10086861_2025.pdf',
    policyforpreventionofDocuments: 'public/pdf_links/Policy  for Preservation of Documents.pdf',
    riskManagementPolicy: '/pdf_links/RISK MANAGEMENT POLICY.pdf',
    AnualReport: '/pdf_links/Kizi_Annual Report_24-25.pdf',
    annualReportKizi: '/pdf_links/Annual Report_KIZI_.pdf',
    MGTReport: '/pdf_links/MGT_9 KIZI_2025.pdf',
    MGT7: '/pdf_links/MGT-7_2024-25 new.pdf',
  };


  const scrutinizerReports: { name: string; date: string; size: string; url: string }[] = [
    {
      name: "Scrutiniser Report for the Corrigendum to the Notice of 09th EGM",
      date: '2026',
      size: 'PDF',
      url: "/pdf_links/SCRUTINIZER'S REPORT_Signed.pdf"
    },
    {
      name: "Scrutinizer Report",
      date: '2026',
      size: 'PDF',
      url: '/pdf_links/Scrutinizer report.pdf'
    },
    {
      name: "E-voting Scrutinizer Report - 2025",
      date: '2025',
      size: 'PDF',
      url: '/pdf_links/E-voting Scrutinizer Report_2025.pdf'
    },
    {
      name: "Scrutiniser Report E-Voting",
      date: '2025',
      size: 'PDF',
      url: '/pdf_links/Scrutiniser Report E-Voting_.pdf'
    },
    {
      name: "Scrutiniser Report E-Voting - 2026",
      date: '2026',
      size: 'PDF',
      url: '/pdf_links/Scrutiniser_report._SD.pdf'
    }
  ];

  const annualReports = [
    {
      name: 'Annual Report for the year Ended 2025-2026',
      date: 'March 31, 2026',
      size: 'PDF',
      url: pdfFiles.annualReportKizi
    },
    {
      name: 'Annual Report for the Year Ended 2024-2025',
      date: 'March 31, 2025',
      size: 'PDF',
      url: pdfFiles.AnualReport
    },
    {
      name: 'Annual Report for the Year Ended 2023-2024',
      date: 'March 31, 2024',
      size: 'PDF',
      url: '/pdf_links/ANNUAL_REPORT_KIZI_31.03.2024.pdf'
    },
    {
      name: 'Annual Report for the Year Ended 2022-2023',
      date: 'March 31, 2023',
      size: 'PDF',
      url: '/pdf_links/ANNUAL REPORT 2022-23.pdf'
    }
  ];

  const annualReturns = [
    {
      name: 'MGT-7 Annual Return 2024-2025',
      date: 'FY 2024-25',
      size: 'PDF',
      url: pdfFiles.MGT7
    },
    {
      name: 'MGT-9 Annual Return Extract',
      date: 'March 31, 2025',
      size: 'PDF',
      url: pdfFiles.MGTReport
    },
    { 
      name: 'Results for the Half Year and Year Ended 31st March, 2025',
      date: 'March 31, 2025',
      size: '4.71 MB',
      url: '/pdf_links/ec018ab0-08f5-4fc0-8ab0-f3c48d552fca.pdf'
    },
    { 
      name: 'For The period Ended 30th Sep 2024', 
      date: 'September 30, 2024', 
      size: '1.7 MB',
      url: pdfFiles.reportSep2024
    },
    { 
      name: 'For The Period Ended 30 June, 2023', 
      date: 'June 30, 2023', 
      size: '20 MB',
      url: pdfFiles.reportJune2023
    },
    { 
      name: 'For The Period Ended 31 March, 2023', 
      date: 'March 31, 2023', 
      size: '9.9 MB',
      url: pdfFiles.reportMarch2023
    }
  ];

  const handleAddEvent = () => {
    if (!selectedDate || !newEvent.name) return;
    setEvents(prev => ([
      ...prev,
      { date: selectedDate, name: newEvent.name, attachment: newEvent.attachment }
    ]));
    setNewEvent({ name: '', attachment: '' });
    setShowEventModal(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* Logo with margin below */}
            <div className="flex flex-col items-center mb-8 mt-2">
              <img src={logo} alt="Kizi Apparels" className="h-[32px] w-auto" />
            </div>
            <div className="bg-white rounded-lg shadow-md p-4">
              <div className="space-y-2">
                <button
                  onClick={() => setActiveTab('dashboard')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'dashboard' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <Home className="h-5 w-5 mr-3" />
                  Dashboard
                </button>
                <button
                  onClick={() => setActiveTab('corporateGovernance')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'corporateGovernance' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Corporate Governance
                </button>
                <button
                  onClick={() => setActiveTab('annualReport')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'annualReport' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Annual Report
                </button>
                <button
                  onClick={() => setActiveTab('annualReturn')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'annualReturn' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Annual Return
                </button>
                <button
                  onClick={() => setActiveTab('shareholding')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'shareholding' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <BarChart2 className="h-5 w-5 mr-3" />
                  Shareholding Pattern
                </button>
                <button
                  onClick={() => setActiveTab('calendar')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'calendar' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <Calendar className="h-5 w-5 mr-3" />
                  Future Events
                </button>
                <button
                  onClick={() => setActiveTab('policies')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'policies' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Policies
                </button>
                <button
                  onClick={() => setActiveTab('committees')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'committees' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Company Members
                </button>
                <button
                  onClick={() => setActiveTab('announcements')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'announcements' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <Bell className="h-5 w-5 mr-3" />
                  Announcements
                </button>
                <button
                  onClick={() => setActiveTab('notices')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'notices' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <Bell className="h-5 w-5 mr-3" />
                  Notices
                </button>
                <button
                  onClick={() => setActiveTab('votingResults')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'votingResults' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <BarChart2 className="h-5 w-5 mr-3" />
                  Voting Results
                </button>
                <button
                  onClick={() => setActiveTab('scrutinizerReport')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'scrutinizerReport' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Scrutinizer Report
                </button>
                <button
                  onClick={() => setActiveTab('otherDocuments')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'otherDocuments' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Other Documents
                </button>
                <button
                  onClick={() => setActiveTab('newspaperPublication')}
                  className={`w-full text-left px-4 py-2 rounded-md flex items-center ${
                    activeTab === 'newspaperPublication' ? 'bg-primary-50 text-primary-900' : 'hover:bg-gray-50'
                  }`}
                >
                  <FileText className="h-5 w-5 mr-3" />
                  Newspaper Publication
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            {activeTab === 'dashboard' && (
              <div className="space-y-6">
                {/* Company Prospectus Section - moved to new tab */}
                {/* Notices Section */}
                <div className="bg-white rounded-lg shadow-md">
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Important Notices</h2>
                    <div className="space-y-4">
                      <div className="border rounded-lg p-8 text-center">
                        <Bell className="h-12 w-12 text-gray-400 mx-auto mb-3" />
                        <p className="text-gray-600">No new notices at this time</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'corporateGovernance' && (
              <div className="space-y-6">
                {/* Corporate Governance Certificates */}
                <div className="bg-white rounded-lg shadow-md mt-6">
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Corporate Governance Certificates</h2>
                    <div className="space-y-4">
                      <div className="border rounded-lg p-4 hover:bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center">
                          <FileText className="h-6 w-6 text-gray-400 mr-3" />
                          <div>
                            <h3 className="font-medium text-gray-900">Certificate for Non-Applicability of Corporate Governance Provisions under SEBI regulations 2015 for the quarter ended on JANUARY 13, 2025</h3>
                          </div>
                        </div>
                        <a href="/pdf_links/13.01.2025.pdf" className="flex items-center text-blue-600 hover:text-blue-800 ml-4" target="_blank" rel="noopener noreferrer">
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                      <div className="border rounded-lg p-4 hover:bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center">
                          <FileText className="h-6 w-6 text-gray-400 mr-3" />
                          <div>
                            <h3 className="font-medium text-gray-900">Certificate for Non-Applicability of Corporate Governance Provisions under SEBI regulations, 2015 for the quarter ended on March 31, 2025</h3>
                          </div>
                        </div>
                        <a href="/pdf_links/24.04.2025.pdf" className="flex items-center text-blue-600 hover:text-blue-800 ml-4" target="_blank" rel="noopener noreferrer">
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                      <div className="border rounded-lg p-4 hover:bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center">
                          <FileText className="h-6 w-6 text-gray-400 mr-3" />
                          <div>
                            <h3 className="font-medium text-gray-900">Certificate for Non-Applicability of Corporate Governance Provisions under SEBI Regulations, 2015 for the quarter ended on SEPTEMBER 30TH, 2024</h3>
                          </div>
                        </div>
                        <a href="/pdf_links/30.09.2024.pdf" className="flex items-center text-blue-600 hover:text-blue-800 ml-4" target="_blank" rel="noopener noreferrer">
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                      <div className="border rounded-lg p-4 hover:bg-gray-50 flex items-center justify-between">
                        <div className="flex items-center">
                          <FileText className="h-6 w-6 text-gray-400 mr-3" />
                          <div>
                            <h3 className="font-medium text-gray-900">Certificate for Non-Applicability of Corporate Governance Provisions under SEBI Regulations, 2015 for the quarter ended on JANUARY 13, 2025</h3>
                          </div>
                        </div>
                        <a href="/pdf_links/30.12.2024.pdf" className="flex items-center text-blue-600 hover:text-blue-800 ml-4" target="_blank" rel="noopener noreferrer">
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'annualReport' && (
              <div className="bg-white rounded-lg shadow-md">
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Annual Report</h2>
                  <div className="space-y-4">
                    {annualReports.map((report, index) => (
                      <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">{report.name}</p>
                            <p className="text-sm text-gray-500">Published: {report.date}</p>
                          </div>
                        </div>
                        <a 
                          href={report.url}
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'annualReturn' && (
              <div className="bg-white rounded-lg shadow-md">
                <div className="p-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-4">Annual Return</h2>
                  <div className="space-y-4">
                    {annualReturns.map((report, index) => (
                      <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">{report.name}</p>
                            <p className="text-sm text-gray-500">Published: {report.date}</p>
                          </div>
                        </div>
                        <a 
                          href={report.url}
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'shareholding' && (
              <div className="space-y-6">
                <div className="bg-white rounded-lg shadow-md">
                  <div className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h2 className="text-xl font-semibold text-gray-900">Shareholding Pattern</h2>
                      <a
                        href="/pdf_links/SHAREHOLDING_PATTERN_AS_ON_31.12.2025.pdf"
                        className="flex items-center text-blue-600 hover:text-blue-800 text-xs font-semibold"
                        target="_blank"
                        rel="noopener noreferrer"
                        download
                        type="application/pdf"
                      >
                        <Download className="h-5 w-5 mr-1" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                    <div className="overflow-x-auto">
                      <table className="min-w-max border text-xs">
                        <thead>
                          <tr className="bg-gray-50">
                            <th rowSpan={2} className="px-2 py-2 border">Category<br/>(I)</th>
                            <th rowSpan={2} className="px-2 py-2 border">Category of shareholder<br/>(II)</th>
                            <th rowSpan={2} className="px-2 py-2 border">No. of Shareholders<br/>(III)</th>
                            <th rowSpan={2} className="px-2 py-2 border">No. of fully paid up equity Share held<br/>(IV)</th>
                            <th rowSpan={2} className="px-2 py-2 border">No. of partly paid-up equity Share held<br/>(V)</th>
                            <th rowSpan={2} className="px-2 py-2 border">No. of shares underlying Depository Receipts<br/>(VI)</th>
                            <th rowSpan={2} className="px-2 py-2 border">Total no. shares held (VII) = (IV)+(V)+(VI)</th>
                            <th rowSpan={2} className="px-2 py-2 border">Shareholding as a % of total no. of shares (calculated as per SCRR, 1957) (VIII) As a % of (A+B+C2)</th>
                            <th colSpan={3} className="px-2 py-2 border">Number of Voting Rights held in each class of securities (IX)</th>
                            <th rowSpan={2} className="px-2 py-2 border">No. of Shares Underlying Outstanding convertible securities (including Warrants) (X)</th>
                            <th rowSpan={2} className="px-2 py-2 border">Shareholding as a % assuming full conversion of convertible securities (as a % of diluted share capital) (XI) = (VII)+(X) As a % of (A+B+C2)</th>
                            <th colSpan={2} className="px-2 py-2 border">Number of Locked in shares (XII)</th>
                            <th colSpan={2} className="px-2 py-2 border">Number of Shares pledged or otherwise encumbered (XIII)</th>
                            <th rowSpan={2} className="px-2 py-2 border">Number of equity shares held in dematerialized form (XIV)</th>
                          </tr>
                          <tr className="bg-gray-50">
                            <th className="px-2 py-2 border">Class Equity x</th>
                            <th className="px-2 py-2 border">Class Others y</th>
                            <th className="px-2 py-2 border">Total</th>
                            <th className="px-2 py-2 border">No. (a)</th>
                            <th className="px-2 py-2 border">As a % of total shares held (b)</th>
                            <th className="px-2 py-2 border">No. (a)</th>
                            <th className="px-2 py-2 border">As a % of total shares held (b)</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-200">
                          {/* Promoter & Promoter Group */}
                          <tr>
                            <td className="border px-2 py-1">(A)</td>
                            <td className="border px-2 py-1">Promoter & Promoter Group</td>
                            <td className="border px-2 py-1">3</td>
                            <td className="border px-2 py-1">44,59,800</td>
                            <td className="border px-2 py-1">44,59,800</td>
                            <td className="border px-2 py-1">57.04</td>
                            <td className="border px-2 py-1">44,59,800</td>
                            <td className="border px-2 py-1">57.04</td>
                            <td className="border px-2 py-1">44,59,800</td>
                            <td className="border px-2 py-1">0</td>
                            <td className="border px-2 py-1">44,59,800</td>
                            <td className="border px-2 py-1">44,05,800</td>
                            <td className="border px-2 py-1">98.79</td>
                            <td className="border px-2 py-1">44,59,800</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                          </tr>
                          {/* Public */}
                          <tr>
                            <td className="border px-2 py-1">(B)</td>
                            <td className="border px-2 py-1">Public</td>
                            <td className="border px-2 py-1">306</td>
                            <td className="border px-2 py-1">33,59,400</td>
                            <td className="border px-2 py-1">33,59,400</td>
                            <td className="border px-2 py-1">42.96</td>
                            <td className="border px-2 py-1">33,59,400</td>
                            <td className="border px-2 py-1">42.96</td>
                            <td className="border px-2 py-1">33,59,400</td>
                            <td className="border px-2 py-1">0</td>
                            <td className="border px-2 py-1">33,59,400</td>
                            <td className="border px-2 py-1">7,55,400</td>
                            <td className="border px-2 py-1">22.49</td>
                            <td className="border px-2 py-1">33,59,400</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                          </tr>
                          {/* Non Promoter-Non Public */}
                          <tr>
                            <td className="border px-2 py-1">(C)</td>
                            <td className="border px-2 py-1">Non Promoter-Non Public</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                          </tr>
                          {/* Shares underlying DRs */}
                          <tr>
                            <td className="border px-2 py-1">(C1)</td>
                            <td className="border px-2 py-1">Shares underlying DRs</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                          </tr>
                          {/* Shares held by Employee Trusts */}
                          <tr>
                            <td className="border px-2 py-1">(C2)</td>
                            <td className="border px-2 py-1">Shares held by Employee Trust</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">0.00</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                          </tr>
                          {/* Total */}
                          <tr className="bg-gray-100 font-semibold">
                            <td className="border px-2 py-1">Grand Total</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">309</td>
                            <td className="border px-2 py-1">78,19,200</td>
                            <td className="border px-2 py-1">78,19,200</td>
                            <td className="border px-2 py-1">100.00</td>
                            <td className="border px-2 py-1">78,19,200</td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1"></td>
                            <td className="border px-2 py-1">78,19,200</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                            <td className="border px-2 py-1">-</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <p className="text-xs text-gray-500 mt-4">* As on 31 March 2025<br/>Note:C=C1+C2<br/>Grand Total=A+B+C</p>
                  </div>
                </div>

                {/* Historical Shareholding Pattern */}
                <div className="bg-white rounded-lg shadow-md">
                  <div className="p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">Historical Shareholding Pattern</h2>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">Shareholding Pattern as on December 31, 2025</p>
                            <p className="text-sm text-gray-500">Published: December 31, 2025</p>
                          </div>
                        </div>
                        <a
                          href="/pdf_links/SHAREHOLDING_PATTERN_AS_ON_31.12.2025.pdf"
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          type="application/pdf"
                        >
                          <Download className="h-5 w-5 mr-1" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                      <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">Shareholding Pattern as on September 30, 2025</p>
                            <p className="text-sm text-gray-500">Published: September 30, 2025</p>
                          </div>
                        </div>
                        <a
                          href="/pdf_links/SHAREHOLDING_PATTERN_AS_ON_30.09.2025.pdf"
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          type="application/pdf"
                        >
                          <Download className="h-5 w-5 mr-1" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                      <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">Shareholding Pattern as on June 30, 2025</p>
                            <p className="text-sm text-gray-500">Published: June 30, 2025</p>
                          </div>
                        </div>
                        <a
                          href="/pdf_links/SHAREHOLDING_PATTERN_AS_ON_30.06.2025.pdf"
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          type="application/pdf"
                        >
                          <Download className="h-5 w-5 mr-1" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                      <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">Shareholding Pattern as on March 31, 2025</p>
                            <p className="text-sm text-gray-500">Published: March 31, 2025</p>
                          </div>
                        </div>
                        <a
                          href="/pdf_links/SHAREHOLDING_PATTERN_AS_ON_31.03.2025.pdf"
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          type="application/pdf"
                        >
                          <Download className="h-5 w-5 mr-1" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                      <div className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">Shareholding Pattern as on March 31, 2024</p>
                            <p className="text-sm text-gray-500">Published: March 31, 2024</p>
                          </div>
                        </div>
                        <a 
                          href={pdfFiles.shareholdingPattern}
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                          download
                          type="application/pdf"
                        >
                          <Download className="h-5 w-5 mr-1" />
                          <span>Download PDF</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'calendar' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Future Events</h2>
                <div className="flex flex-col md:flex-row gap-8">
                  <div>
                    <ReactCalendar
                      onChange={value => setCalendarDate(value as Date)}
                      value={calendarDate as Date}
                      onClickDay={(date) => {
                        setCalendarDate(date);
                        setSelectedDate(formatDate(date));
                      }}
                      tileContent={({ date, view }) => {
                        if (view === 'month') {
                          const key = formatDate(date);
                          const dayEvents = events.filter(event => event.date === key);
                          return dayEvents.length > 0 ? (
                            <div className="flex justify-center mt-1">
                              <div className="relative group">
                                <span className="block w-2 h-2 rounded-full bg-accent-500 group-hover:bg-accent-700 transition"></span>
                                <div className="absolute left-1/2 -translate-x-1/2 mt-2 z-50 hidden group-hover:block bg-white text-xs text-primary-900 rounded shadow-lg px-2 py-1 whitespace-nowrap">
                                  {dayEvents.map((e, i) => (
                                    <div key={i}>{e.name}</div>
                                  ))}
                                </div>
                              </div>
                            </div>
                          ) : null;
                        }
                        return null;
                      }}
                      tileClassName={({ date, view }) => {
                        if (view === 'month') {
                          const key = formatDate(date);
                          if (key === formatDate(new Date())) return 'rcal-today';
                          if (key === formatDate(calendarDate as Date)) return 'rcal-selected';
                        }
                        return '';
                      }}
                      className="rounded-xl shadow-lg p-2 bg-white border border-gray-200 w-full max-w-md mx-auto rcal-root"
                    />
                  </div>
                  <div className="flex-1">
                    {selectedDate && events.filter(e => e.date === selectedDate).length > 0 && (
                      <div className="mb-4">
                        <h3 className="font-semibold text-primary-900 mb-2">Events on {selectedDate}</h3>
                        <ul className="space-y-2">
                          {events.filter(e => e.date === selectedDate).map((event, idx) => (
                            <li key={idx} className="bg-primary-50 rounded p-3 flex items-center gap-3">
                              <span className="font-medium text-primary-800">{event.name}</span>
                              {event.attachment ? (
                                event.attachment !== '#' ? (
                                  <a 
                                    href={event.attachment} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-primary-600 flex items-center gap-1 ml-2"
                                  >
                                    <FileText className="w-4 h-4" />
                                    <span>{event.attachment.endsWith('.html') ? 'View XBRL' : 'View PDF'}</span>
                                  </a>
                                ) : (
                                  <span className="text-gray-400 flex items-center gap-1 ml-2 cursor-not-allowed opacity-60">
                                    <FileText className="w-4 h-4" />
                                    <span>Attachment Unavailable</span>
                                  </span>
                                )
                              ) : null}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                    {isAdmin && (
                      <button
                        className="inline-flex items-center gap-2 px-4 py-2 bg-primary-600 text-white rounded hover:bg-primary-700 transition mb-2"
                        onClick={() => setShowEventModal(true)}
                        type="button"
                      >
                        <Plus className="w-4 h-4" /> Add Event
                      </button>
                    )}
                  </div>
                </div>

                {/* Events Section */}
                <div className="mt-8">
                  <h3 className="text-xl font-semibold text-primary-900 mb-6">Events</h3>
                  
                  {/* Board Meetings */}
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-primary-900 mb-4">Board Meetings</h4>
                    <div className="space-y-4">
                      {events
                        .filter(event => event.name.toLowerCase().includes('board meeting'))
                        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                        .map((event, idx) => (
                          <div key={idx} className="bg-white border rounded-lg p-4 hover:bg-gray-50">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3">
                                  <div className="bg-primary-100 text-primary-900 px-3 py-1 rounded-full text-sm font-medium">
                                    {new Date(event.date).toLocaleDateString('en-US', { 
                                      year: 'numeric', 
                                      month: 'long', 
                                      day: 'numeric' 
                                    })}
                                  </div>
                                </div>
                                <p className="mt-2 text-gray-900">{event.name}</p>
                              </div>
                              {event.attachment ? (
                                event.attachment !== '#' ? (
                                  <a 
                                    href={event.attachment} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-primary-600 flex items-center gap-1 ml-4"
                                  >
                                    <FileText className="w-4 h-4" />
                                    <span>{event.attachment.endsWith('.html') ? 'View XBRL' : 'View PDF'}</span>
                                  </a>
                                ) : (
                                  <span className="text-gray-400 flex items-center gap-1 ml-4 cursor-not-allowed opacity-60">
                                    <FileText className="w-4 h-4" />
                                    <span>Attachment Unavailable</span>
                                  </span>
                                )
                              ) : null}
                            </div>
                          </div>
                      ))}
                    </div>
                  </div>

                  {/* Integrated Filings */}
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-primary-900 mb-4">Integrated Filings</h4>
                    <div className="space-y-4">
                      {events
                        .filter(event => event.name.toLowerCase().includes('integrated filing'))
                        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                        .map((event, idx) => (
                          <div key={idx} className="bg-white border rounded-lg p-4 hover:bg-gray-50">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3">
                                  <div className="bg-primary-100 text-primary-900 px-3 py-1 rounded-full text-sm font-medium">
                                    {new Date(event.date).toLocaleDateString('en-US', { 
                                      year: 'numeric', 
                                      month: 'long', 
                                      day: 'numeric' 
                                    })}
                                  </div>
                                </div>
                                <p className="mt-2 text-gray-900">{event.name}</p>
                              </div>
                              {event.attachment ? (
                                event.attachment !== '#' ? (
                                  <a 
                                    href={event.attachment} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-primary-600 flex items-center gap-1 ml-4"
                                  >
                                    <FileText className="w-4 h-4" />
                                    <span>{event.attachment.endsWith('.html') ? 'View XBRL' : 'View PDF'}</span>
                                  </a>
                                ) : (
                                  <span className="text-gray-400 flex items-center gap-1 ml-4 cursor-not-allowed opacity-60">
                                    <FileText className="w-4 h-4" />
                                    <span>Attachment Unavailable</span>
                                  </span>
                                )
                              ) : null}
                            </div>
                          </div>
                      ))}
                    </div>
                  </div>

                  {/* Other Events */}
                  <div className="mb-8">
                    <h4 className="text-lg font-medium text-primary-900 mb-4">Other Events</h4>
                    <div className="space-y-4">
                      {events
                        .filter(event => 
                          !event.name.toLowerCase().includes('board meeting') && 
                          !event.name.toLowerCase().includes('integrated filing') &&
                          event.attachment // Only include events with attachments
                        )
                        .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
                        .map((event, idx) => (
                          <div key={idx} className="bg-white border rounded-lg p-4 hover:bg-gray-50">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-center gap-3">
                                  <div className="bg-primary-100 text-primary-900 px-3 py-1 rounded-full text-sm font-medium">
                                    {new Date(event.date).toLocaleDateString('en-US', { 
                                      year: 'numeric', 
                                      month: 'long', 
                                      day: 'numeric' 
                                    })}
                                  </div>
                                </div>
                                <p className="mt-2 text-gray-900">{event.name}</p>
                              </div>
                              {event.attachment ? (
                                event.attachment !== '#' ? (
                                  <a 
                                    href={event.attachment} 
                                    target="_blank" 
                                    rel="noopener noreferrer" 
                                    className="text-primary-600 flex items-center gap-1 ml-4"
                                  >
                                    <FileText className="w-4 h-4" />
                                    <span>{event.attachment.endsWith('.html') ? 'View XBRL' : 'View PDF'}</span>
                                  </a>
                                ) : (
                                  <span className="text-gray-400 flex items-center gap-1 ml-4 cursor-not-allowed opacity-60">
                                    <FileText className="w-4 h-4" />
                                    <span>Attachment Unavailable</span>
                                  </span>
                                )
                              ) : null}
                            </div>
                          </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Modal for adding event */}
                {isAdmin && showEventModal && (
                  <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
                    <div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md border border-accent-200">
                      <h3 className="text-xl font-bold mb-4 text-primary-900">Add Event for {selectedDate}</h3>
                      <input
                        type="text"
                        className="w-full border rounded px-3 py-2 mb-3 focus:ring-2 focus:ring-accent-500"
                        placeholder="Event Name"
                        value={newEvent.name}
                        onChange={e => setNewEvent(ev => ({ ...ev, name: e.target.value }))}
                      />
                      <input
                        type="text"
                        className="w-full border rounded px-3 py-2 mb-3 focus:ring-2 focus:ring-accent-500"
                        placeholder="Attachment URL (optional)"
                        value={newEvent.attachment}
                        onChange={e => setNewEvent(ev => ({ ...ev, attachment: e.target.value }))}
                      />
                      <div className="flex gap-2 justify-end">
                        <button
                          className="px-4 py-2 rounded bg-gray-200 hover:bg-gray-300"
                          onClick={() => { setShowEventModal(false); setNewEvent({ name: '', attachment: '' }); }}
                        >
                          Cancel
                        </button>
                        <button
                          className="px-4 py-2 rounded bg-accent-500 text-white hover:bg-accent-600"
                          onClick={handleAddEvent}
                        >
                          Add Event
                        </button>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'policies' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Corporate Policies</h2>
                <div className="space-y-6">
                  {Object.entries({
                    'Whistle Blower Policy': pdfFiles.whistleBlowerPolicy,
                    'Code for Independent Directors': pdfFiles.codeForIndependentDirectors,
                    'Nomination and Remuneration Policy': pdfFiles.nominationPolicy,
                    'Code of Prevention of Insider Trading': pdfFiles.insiderTradingCode,
                    'Draft Policy on Determining Material Events': pdfFiles.materialEventsPolicy,
                    'Related Party Transaction Policy': pdfFiles.relatedPartyTransactionPolicy,
                    'Policy on Disclosure of UPSI': pdfFiles.upsiDisclosurePolicy,
                    'Familiarization Program for Independent Directors': pdfFiles.familiarizationProgram,
                    'Familiarization Program': pdfFiles.familiarizationProgramNew,
                    'Policy on Board Diversity': pdfFiles.boardDiversityPolicy,
                    'Code of Conduct': pdfFiles.codeOfConduct,
                    'Performance Evaluation Policy': pdfFiles.performanceEvaluationPolicy,
                    'Criteria for Making Payment to Non Executive Director': pdfFiles.criteriaformakingpayments,
                    'Web Archival Policy': pdfFiles.webArchivalPolicy,
                    'Policy for Preservation of Documents': pdfFiles.preservationOfDocuments,
                    'Disclosure of Contact Details of KMP': pdfFiles.disclosureOfKMPContact,
                    'Disclosure of Contact Details': pdfFiles.disclosureofContactDetails,
                    'Policy for Prevention of Documents': pdfFiles.policyforpreventionofDocuments,
                    'Risk Management Policy': pdfFiles.riskManagementPolicy,
                  }).map(([title, pdfUrl], index) => (
                    <div key={index} className="border rounded-lg p-4 hover:bg-gray-50">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center">
                          <FileText className="h-6 w-6 text-gray-400 mr-3" />
                          <div>
                            <h3 className="font-medium text-gray-900">{title}</h3>
                            <p className="text-sm text-gray-500">Last Updated: Feb 2024</p>
                          </div>
                        </div>
                        <a 
                          href={pdfUrl}
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'committees' && (
              <div className="mb-8">
                <h2 className="text-2xl font-bold text-primary-900 mb-8 text-center">Company Members</h2>
                <div className="space-y-8">
                  {committeeMembers.map((committee, index) => (
                    <div key={index} className="bg-white rounded-xl shadow-md p-6">
                      <h4 className="text-xl font-semibold text-primary-900 mb-4">{committee.name}</h4>
                      <div className="overflow-x-auto">
                        <table className="min-w-full">
                          <thead>
                            <tr className="bg-gray-50">
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Name</th>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">DIN/PAN</th>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Designation</th>
                              <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Role</th>
                              {committee.members[0].dateOfAppointment && (
                                <th className="px-4 py-2 text-left text-sm font-medium text-gray-600">Date of Appointment</th>
                              )}
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-gray-200">
                            {committee.members.map((member, memberIndex) => (
                              <tr key={memberIndex} className="hover:bg-gray-50">
                                <td className="px-4 py-3 text-sm text-gray-900">{member.name}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{member.din}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{member.designation}</td>
                                <td className="px-4 py-3 text-sm text-gray-600">{member.role}</td>
                                {member.dateOfAppointment && (
                                  <td className="px-4 py-3 text-sm text-gray-600">{member.dateOfAppointment}</td>
                                )}
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'announcements' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Announcements</h2>
                <div className="space-y-6">
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of EGM</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">EGM</span>
                    </div>
                    <div className="text-gray-700 mb-2">Official outcome of the Extraordinary General Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: December 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Outcome of EGM 11.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">EGM Notice</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">EGM</span>
                    </div>
                    <div className="text-gray-700 mb-2">Notice of the Extraordinary General Meeting of Kizi Apparels Ltd.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: November 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/KIZI_EGM NOTICE.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Corrigendum to Notice</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">Notice</span>
                    </div>
                    <div className="text-gray-700 mb-2">Corrigendum to the earlier issued notice.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: November 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Corrigendum to Notice.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting (30-Sep-2026)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Outcome of the Board Meeting held on September 30, 2026.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: September 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Outcome of Board Meeting_sd_30.09.2026.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Intimation of Board Meeting (30-Sep-2026)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Notice regarding the Board Meeting dated September 30, 2026.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: September 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Intimation of Board Meeting_Sd_30.09.2026.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting (11-May-2026) - Additional</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Additional outcome document of the Board Meeting held on May 11, 2026.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: May 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Outcome of Board Meeting_11052026_SD (2).pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Notice of Board Meeting (March 2026)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Notice of the Board Meeting scheduled for March 2026.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: March 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Notice of Board Meeting_March_26.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Notice of Board Meeting</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Notice of the Board Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Notice of Board Meeting_.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Outcome of the Board Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/OUTCOME OF BOARD MEETING (2).pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Non Applicability of Annual Secretarial Compliance Report</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">Intimation regarding non-applicability of the Annual Secretarial Compliance Report.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Non Applicability Of Annual Secretarial Compliance Report.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement: Outcome of Board Meeting (11-May-2026) */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting (11-May-2026)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Outcome of the Board Meeting held on May 11, 2026.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: May 2026</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Outcome of Board Meeting_11052026_SD.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement: Outcome of Board Meeting */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting (14-Nov-2024)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Summary of resolutions and key decisions from the latest meeting of the Board of Directors.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2025</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/OUTCOME OF BOARD MEETING.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 1 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Results For The Half Year & Year Ended 31st March, 2025</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">Result</span>
                    </div>
                    <div className="text-gray-700 mb-2">Revised Considered and Approved Audited Financial Results for the Half year and Financial Year ended 31st March, 2025</div>
                    <div className="text-xs text-gray-500 mb-2">Exchange Received Time: 28-05-2025 21:24:43 | Disseminated Time: 28-05-2025 21:24:43 | Time Taken: 00:00:00</div>
                    <div className="flex items-center gap-4">
                      <a href="https://www.bseindia.com/xml-data/corpfiling/AttachLive/2f78a685-db85-4d63-b6f4-8bea244dcaac.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> 0.44 MB PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 2 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Results For The Half Year & Year Ended 31st March, 2025</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">Result</span>
                    </div>
                    <div className="text-gray-700 mb-2">Considered and Approved Audited Standalone Financial Results of the Company for the Half year and year ended 31st March, 2025</div>
                    <div className="text-xs text-gray-500 mb-2">Exchange Received Time: 28-05-2025 19:12:56 | Disseminated Time: 28-05-2025 19:12:56 | Time Taken: 00:00:00</div>
                    <div className="flex items-center gap-4">
                      <a href="https://www.bseindia.com/xml-data/corpfiling/AttachLive/dfc75494-103a-4386-ac50-ba01703334f3.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> 4.82 MB PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 5 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Kizi Apparels Ltd. Joins Hands With AJIO, A Reliance Retail Venture, To Expand Digital Retail Presence</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">This is to Inform to the Stock Exchange that KIZI APPARELS LTD, Joining hands with AJIO, a Reliance Retail Venture.</div>
                    <div className="text-xs text-gray-500 mb-2">Exchange Received Time: 19-05-2025 12:42:27 | Disseminated Time: 19-05-2025 12:42:27 | Time Taken: 00:00:00</div>
                    <div className="flex items-center gap-4">
                      <a href="https://www.bseindia.com/xml-data/corpfiling/AttachHis/0888787c-3628-4c3f-a2e0-9bdb8cd2b404.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> 0.27 MB PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 6 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Non Applicability Of Large Corporate Disclosure</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">Non Applicability of Large Corporate Disclosure</div>
                    <div className="text-xs text-gray-500 mb-2">Exchange Received Time: 14-05-2025 19:27:27 | Disseminated Time: 14-05-2025 19:27:28 | Time Taken: 00:00:01</div>
                    <div className="flex items-center gap-4">
                      <a href="https://www.bseindia.com/xml-data/corpfiling/AttachHis/8be6babe-a096-4797-8898-e66afb40d6dd.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> 0.16 MB PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 7 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Board Meeting Intimation for Consider And Approve Audited Standalone Financial Results Of The Company For The Half Year And Year Ended 31st March, 2025</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Kizi Apparels Ltd has informed BSE that the meeting of the Board of Directors of the Company is scheduled on 28/05/2025, inter alia, to consider and approve Audited Standalone Financial Results ... <a href="https://www.bseindia.com/xml-data/corpfiling/AttachHis/21f9d7be-7b50-4fb0-92e0-60c33d8c7b60.pdf" className="text-blue-600 hover:underline">Read More..</a></div>
                    <div className="text-xs text-gray-500 mb-2">Exchange Received Time: 13-05-2025 18:21:08 | Disseminated Time: 13-05-2025 18:21:09 | Time Taken: 00:00:01</div>
                    <div className="flex items-center gap-4">
                      <a href="https://www.bseindia.com/xml-data/corpfiling/AttachHis/21f9d7be-7b50-4fb0-92e0-60c33d8c7b60.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> 0.18 MB PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 8 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Compliances-Certificate under Reg. 74 (5) of SEBI (DP) Regulations, 2018</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">Compliance Certificate Under Regulation 74(5) of SEBI(DP) Regulation,2018</div>
                    <div className="text-xs text-gray-500 mb-2">Exchange Received Time: 15-04-2025 12:20:02 | Disseminated Time: 15-04-2025 12:20:03 | Time Taken: 00:00:01</div>
                    <div className="flex items-center gap-4">
                      <a href="https://www.bseindia.com/xml-data/corpfiling/AttachHis/236ca592-cd9c-492f-b3a3-b5485dd31da5.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> 0.56 MB PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 9 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Closure of Trading Window</span>
                      <span className="inline-block bg-pink-100 text-pink-800 text-xs font-semibold px-2 py-1 rounded">Insider Trading / SAST</span>
                    </div>
                    <div className="text-gray-700 mb-2">Declaration of Financial Results for The Half year and Year Ended on 31st March, 2025</div>
                    <div className="text-xs text-gray-500 mb-2">Exchange Received Time: 26-03-2025 19:05:11 | Disseminated Time: 26-03-2025 19:05:11 | Time Taken: 00:00:00</div>
                    <div className="flex items-center gap-4">
                      <a href="https://www.bseindia.com/xml-data/corpfiling/AttachHis/4a2c26eb-5f86-4122-87ac-f49a2cfd4a52.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> 0.28 MB PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 10: Reliance */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Corporate Announcement: Partnership with Reliance</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">Kizi Apparels Ltd. announces a new partnership with Reliance to expand its retail presence.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: May 2025</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/CORPORATE ANNOUNCEMENT_Reliance.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 11: Myntra */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Corporate Announcement: Partnership with Myntra</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">Kizi Apparels Ltd. announces a new partnership with Myntra to expand its digital retail reach.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: May 2025</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Corporate Announcment_Myntra.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 12: Intimation of Board Meeting 14-11-2024 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Intimation of Board Meeting (14-Nov-2024)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Notice regarding the Board Meeting scheduled for November 14, 2024.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: November 2024</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Intimation of Board Meeting 14-11- 2024..pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 13: Outcome of 2nd AGM KIZI */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of 2nd AGM</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">AGM</span>
                    </div>
                    <div className="text-gray-700 mb-2">Summary and resolutions passed at the 2nd Annual General Meeting of Kizi Apparels Ltd.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2024</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Outcome of 2nd AGM KIZI.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 14: Outcome of Board Meeting 14-11-2024 */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting (14-Nov-2024)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Summary of decisions taken at the Board Meeting held on November 14, 2024.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: November 2024</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Outcome of Board Meeting 14-11-2024..pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 15: Outcome of Board Meeting - Independent Director */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting: Independent Director</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Appointment of Independent Director as per the outcome of the Board Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2024</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/Outcome of Board Meeting_INDEPENDENT DIRECTOR.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 16: Outcome of Board Meeting - Kizi Signed */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Board Meeting (Signed)</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Signed outcome document of the recent Board Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2024</div>
                    <div className="flex items-center gap-4">
                      <a href="/pdf_links/outcome of board meeting_kizi signed.pdf" className="flex items-center text-red-600 hover:underline text-sm" target="_blank" rel="noopener noreferrer">
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 17: Proceedings of EGM */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Proceedings of Extraordinary General Meeting (EGM)</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">EGM</span>
                    </div>
                    <div className="text-gray-700 mb-2">Detailed proceedings of the Extraordinary General Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2025</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/Proceedings of EGM.pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 18: General Announcement */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">General Announcement</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">General announcement issued by the company.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2025</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/GENERAL ANNOUNCEMENT.pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 19: Outcome of EGM */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Outcome of Extraordinary General Meeting (EGM)</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">EGM</span>
                    </div>
                    <div className="text-gray-700 mb-2">Official outcome of the Extraordinary General Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2025</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/OUTCOME OF EGM.pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 20: Intimation of Board Meeting */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Intimation of Board Meeting</span>
                      <span className="inline-block bg-purple-100 text-purple-800 text-xs font-semibold px-2 py-1 rounded">Board Meeting</span>
                    </div>
                    <div className="text-gray-700 mb-2">Notice regarding the scheduled Board Meeting.</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2025</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/Intimation of Board Meeting.pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  {/* Announcement 21: Intimation to BSE */}
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Intimation to BSE</span>
                      <span className="inline-block bg-yellow-100 text-yellow-800 text-xs font-semibold px-2 py-1 rounded">Company Update</span>
                    </div>
                    <div className="text-gray-700 mb-2">Intimation filed with the stock exchange (BSE).</div>
                    <div className="text-xs text-gray-500 mb-2">Published: 2025</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/Intimation to BSE.pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'notices' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-6">Notices</h2>
                <div className="space-y-6">
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Notice - KIZI</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">Notice</span>
                    </div>
                    <div className="text-gray-700 mb-2">Official notice from Kizi Apparels Ltd.</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/NOTICE 11111- KIZI.pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Notice - KIZI</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">Notice</span>
                    </div>
                    <div className="text-gray-700 mb-2">Official notice from Kizi Apparels Ltd.</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/NOTICE - KIZI.pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                  <div className="border rounded-lg p-4 shadow hover:bg-gray-50 transition">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-2">
                      <span className="font-bold text-primary-900 text-lg">Corrigendum to Notice</span>
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded">Notice</span>
                    </div>
                    <div className="text-gray-700 mb-2">Corrigendum to the earlier issued notice.</div>
                    <div className="flex items-center gap-4">
                      <a
                        href="/pdf_links/CORRIGENDUM TO NOTICE (1).pdf"
                        className="flex items-center text-red-600 hover:underline text-sm"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" /> View PDF
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'votingResults' && (
              <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center justify-center min-h-[300px]">
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Voting Results</h2>
                <div className="w-full max-w-xl">
                  <div className="border rounded-lg p-6 flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-pink-50 to-pink-100 shadow hover:shadow-lg transition mb-4">
                    <div className="flex items-center mb-4 md:mb-0">
                      <FileText className="h-10 w-10 text-pink-400 mr-4" />
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">Scrutinizer Report</h3>
                        <p className="text-sm text-gray-600">Scrutinizer's report for the voting results.</p>
                      </div>
                    </div>
                    <a
                      href="/pdf_links/Scrutinizer report.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition text-sm font-semibold shadow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="h-5 w-5 mr-1" /> View PDF
                    </a>
                  </div>
                  <div className="border rounded-lg p-6 flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-pink-50 to-pink-100 shadow hover:shadow-lg transition mb-4">
                    <div className="flex items-center mb-4 md:mb-0">
                      <FileText className="h-10 w-10 text-pink-400 mr-4" />
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">Voting Results - 27 September 2024</h3>
                        <p className="text-sm text-gray-600">Official voting results for the meeting held on 27th September, 2024.</p>
                      </div>
                    </div>
                    <a
                      href="/pdf_links/VOTING RESULT_ 27-09-2024.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition text-sm font-semibold shadow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="h-5 w-5 mr-1" /> View PDF
                    </a>
                  </div>
                  <div className="border rounded-lg p-6 flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-pink-50 to-pink-100 shadow hover:shadow-lg transition">
                    <div className="flex items-center mb-4 md:mb-0">
                      <FileText className="h-10 w-10 text-pink-400 mr-4" />
                      <div>
                        <h3 className="font-semibold text-lg text-gray-900">E-voting Scrutinizer Report - 2025</h3>
                        <p className="text-sm text-gray-600">Scrutinizer's consolidated e-voting report for the year 2025.</p>
                      </div>
                    </div>
                    <a
                      href="/pdf_links/E-voting Scrutinizer Report_2025.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-pink-500 text-white rounded hover:bg-pink-600 transition text-sm font-semibold shadow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="h-5 w-5 mr-1" /> View PDF
                    </a>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'scrutinizerReport' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Scrutinizer Report</h2>
                <div className="space-y-4">
                  {scrutinizerReports.length === 0 ? (
                    <div className="border rounded-lg p-8 text-center text-gray-600">No Scrutinizer Reports available yet</div>
                  ) : (
                    scrutinizerReports.map((report, index) => (
                      <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                        <div className="flex items-center">
                          <FileText className="h-5 w-5 text-gray-400 mr-3" />
                          <div>
                            <p className="font-medium text-gray-900">{report.name}</p>
                            <p className="text-sm text-gray-500">Published: {report.date}</p>
                          </div>
                        </div>
                        <a 
                          href={report.url}
                          className="flex items-center text-blue-600 hover:text-blue-800"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          <FileText className="h-5 w-5 mr-1" />
                          <span>View PDF</span>
                        </a>
                      </div>
                    ))
                  )}
                </div>
              </div>
            )}
            {activeTab === 'otherDocuments' && (
              <div className="bg-white rounded-lg shadow-md p-8 flex flex-col items-center justify-center min-h-[300px]">
                <h2 className="text-2xl font-bold text-primary-900 mb-4">Other Documents</h2>
                <div className="w-full max-w-xl space-y-6">
                  <div className="border rounded-xl p-6 flex flex-col md:flex-row items-center justify-between bg-primary-50 shadow hover:shadow-lg transition">
                    <div className="flex items-center mb-4 md:mb-0">
                      <FileText className="h-10 w-10 text-primary-500 mr-4" />
                      <div>
                        <h3 className="font-semibold text-lg text-primary-900">Memorandum of Association (MOA)</h3>
                        <p className="text-sm text-primary-700">The Memorandum of Association of the company.</p>
                      </div>
                    </div>
                    <a
                      href="/pdf_links/MOA.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500 text-white rounded hover:bg-accent-600 transition text-sm font-semibold shadow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="h-5 w-5 mr-1" /> View PDF
                    </a>
                  </div>
                  <div className="border rounded-xl p-6 flex flex-col md:flex-row items-center justify-between bg-primary-50 shadow hover:shadow-lg transition">
                    <div className="flex items-center mb-4 md:mb-0">
                      <FileText className="h-10 w-10 text-primary-500 mr-4" />
                      <div>
                        <h3 className="font-semibold text-lg text-primary-900">Articles of Association (AOA)</h3>
                        <p className="text-sm text-primary-700">The Articles of Association of the company.</p>
                      </div>
                    </div>
                    <a
                      href="/pdf_links/AOA.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500 text-white rounded hover:bg-accent-600 transition text-sm font-semibold shadow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="h-5 w-5 mr-1" /> View PDF
                    </a>
                  </div>
                  <div className="border rounded-xl p-6 flex flex-col md:flex-row items-center justify-between bg-primary-50 shadow hover:shadow-lg transition">
                    <div className="flex items-center mb-4 md:mb-0">
                      <FileText className="h-10 w-10 text-primary-500 mr-4" />
                      <div>
                        <h3 className="font-semibold text-lg text-primary-900">Valuation Report</h3>
                        <p className="text-sm text-primary-700">Independent valuation report.</p>
                      </div>
                    </div>
                    <a
                      href="/pdf_links/Valuation Report.pdf"
                      className="inline-flex items-center gap-2 px-4 py-2 bg-accent-500 text-white rounded hover:bg-accent-600 transition text-sm font-semibold shadow"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="h-5 w-5 mr-1" /> View PDF
                    </a>
                  </div>
                </div>
              </div>
            )}
            {activeTab === 'newspaperPublication' && (
              <div className="bg-white rounded-lg shadow-md p-6">
                <h2 className="text-xl font-semibold text-gray-900 mb-4">Newspaper Publication</h2>
                <div className="space-y-4">
                  {[
                    {
                      name: 'Newspaper Publication',
                      date: 'Nov 6, 2026',
                      url: '/pdf_links/Newspaper Publication_sd_.pdf'
                    },
                    {
                      name: 'Post Intimation with Advertisement (Signed)',
                      date: 'Aug 21, 2025',
                      url: '/pdf_links/POST INTIMATION WITH ADVERTISEMENT_SIGNED_21082025.pdf'
                    },
                    {
                      name: 'Pre Newspaper Advertisement - Kizi',
                      date: '2025',
                      url: '/pdf_links/PRE NEWSPAPER ADVERTISEMENT_KIZI.pdf'
                    }
                  ].map((item, index) => (
                    <div key={index} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg border">
                      <div className="flex items-center">
                        <FileText className="h-5 w-5 text-gray-400 mr-3" />
                        <div>
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-500">Published: {item.date}</p>
                        </div>
                      </div>
                      <a
                        href={item.url}
                        className="flex items-center text-blue-600 hover:text-blue-800"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <FileText className="h-5 w-5 mr-1" />
                        <span>View PDF</span>
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default InvestorPortal;