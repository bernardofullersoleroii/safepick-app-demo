import { useEffect, useMemo, useState } from "react"

/* =========================================================
   DEMO DATA
========================================================= */

const ROLE_NAMES = {
  parent: "Parent / Guardian",
  fetcher: "Authorized Fetcher",
  personnel: "Teacher / School Personnel",
  admin: "School Administrator",
}

const DEMO_ACCOUNTS = {
  parent: {
    name: "Elena Reyes",
    role: "Parent / Guardian",
    email: "parent@safepick.app",
    password: "safepick",
  },

  fetcher: {
    name: "Maria Santos",
    role: "Authorized Fetcher",
    email: "maria.santos",
    password: "safepick",
  },

  personnel: {
    name: "Ms. Liza Dela Cruz",
    role: "Teacher / School Personnel",
    email: "teacher@safepick.app",
    password: "safepick",
  },

  admin: {
    name: "Ms. Ana Cruz",
    role: "School Administrator",
    email: "admin@safepick.app",
    password: "safepick",
  },
}

const INITIAL_STUDENTS = [
  {
    id: "stu-001",
    name: "Sofia Reyes",
    grade: "Grade 2",
    section: "St. Luke",
    studentNumber: "2026-0142",
    status: "Waiting for Pickup",
  },

  {
    id: "stu-002",
    name: "Miguel Reyes",
    grade: "Kindergarten",
    section: "Hope",
    studentNumber: "2026-0068",
    status: "Waiting for Pickup",
  },

  {
    id: "stu-003",
    name: "Angela Cruz",
    grade: "Grade 2",
    section: "St. Luke",
    studentNumber: "2026-0175",
    status: "Picked Up",
  },

  {
    id: "stu-004",
    name: "Daniel Flores",
    grade: "Grade 2",
    section: "St. Luke",
    studentNumber: "2026-0121",
    status: "Fetcher Arrived",
  },

  {
    id: "stu-005",
    name: "Liam Flores",
    grade: "Grade 3",
    section: "St. Matthew",
    studentNumber: "2026-0204",
    status: "Waiting for Pickup",
  },
]

const INITIAL_FETCHERS = [
  {
    id: "fet-001",
    name: "Maria Santos",
    relationship: "Yaya",
    contact: "0917 555 0148",
    status: "Approved",
    accountStatus: "Active",
    username: "maria.santos",
    password: "safepick",
    temporaryPassword: false,
    credential: "SP-2026-0042",
    studentIds: ["stu-001"],
    revokedStudentIds: [],
  },

  {
    id: "fet-002",
    name: "Roberto Reyes",
    relationship: "Uncle",
    contact: "0918 445 7741",
    status: "Approved",
    accountStatus: "Active",
    username: "roberto.reyes",
    password: "safepick",
    temporaryPassword: false,
    credential: "SP-2026-0051",
    studentIds: ["stu-002"],
    revokedStudentIds: [],
  },
]

const INITIAL_REQUESTS = [
  {
    id: "req-001",
    name: "Carla Mendoza",
    relationship: "Family Friend",
    contact: "0920 332 8144",
    studentId: "stu-001",
    requestedBy: "Elena Reyes",
    status: "Pending",
    accountCreated: false,
  },
]

const INITIAL_PARENT_NOTIFICATIONS = [
  {
    id: "pn-001",
    title: "Pickup Confirmed",
    message: "Sofia Reyes was picked up by Maria Santos at 4:18 PM.",
    time: "November 15 • 4:18 PM",
    type: "success",
    recordId: "PK-2026-0000",
  },
]

const INITIAL_TEACHER_NOTIFICATIONS = [
  {
    id: "tn-001",
    title: "Student Picked Up",
    message: "Angela Cruz • Grade 2 – St. Luke",
    time: "4:18 PM",
    type: "success",
  },
]

const INITIAL_RECORDS = [
  {
    id: "PK-2026-0000",
    studentId: "stu-001",
    studentName: "Sofia Reyes",
    fetcherId: "fet-001",
    fetcherName: "Maria Santos",
    relationship: "Yaya",
    time: "4:18 PM",
    date: "November 15, 2026",
    verifiedBy: "Ms. Liza Dela Cruz",
    pickupMode: "Phone-to-Phone",
    credentialType: "digital",
    offlineAtPickup: false,
    syncStatus: "Synced",
    notificationStatus: "Sent",
    smsStatus: "Standby",
    trackingEligible: true,
    trackingStatus: "Arrived Home",
    trackingProgress: 100,
    homeEtaMinutes: 0,
    createdAt: 1763209080000,
  },
  {
    id: "PK-2026-0001",
    studentId: "stu-003",
    studentName: "Angela Cruz",
    fetcherId: null,
    fetcherName: "Elena Cruz",
    relationship: "Mother",
    time: "4:18 PM",
    date: "October 16, 2026",
    verifiedBy: "Ms. Liza Dela Cruz",
    pickupMode: "School-Printed QR",
    credentialType: "printed",
    offlineAtPickup: false,
    syncStatus: "Synced",
    notificationStatus: "Sent",
    smsStatus: "Standby",
    trackingEligible: false,
    trackingStatus: "Not Available",
    trackingProgress: 0,
    homeEtaMinutes: null,
    createdAt: 1760617080000,
  },
]

/* =========================================================
   MAIN APP
========================================================= */

function App() {
  const [mode, setMode] = useState("presentation")
  const [leftPhoneRole, setLeftPhoneRole] = useState("parent")
  const [rightPhoneRole, setRightPhoneRole] = useState("personnel")
  const [hardwarePhoneRole, setHardwarePhoneRole] = useState("fetcher")
  const [hardwareSchoolRole, setHardwareSchoolRole] = useState("personnel")
  const [schoolOffline, setSchoolOffline] = useState(false)
  const [homeLocations, setHomeLocations] = useState({
    "stu-001": { x: 82, y: 74, label: "Home", address: "Bagtas, Tanza, Cavite" },
    "stu-002": { x: 72, y: 68, label: "Home", address: "Bagtas, Tanza, Cavite" },
  })

  const [students, setStudents] = useState(INITIAL_STUDENTS)
  const [fetchers, setFetchers] = useState(INITIAL_FETCHERS)
  const [fetcherRequests, setFetcherRequests] = useState(INITIAL_REQUESTS)
  const [parentNotifications, setParentNotifications] = useState(INITIAL_PARENT_NOTIFICATIONS)
  const [teacherNotifications, setTeacherNotifications] = useState(INITIAL_TEACHER_NOTIFICATIONS)
  const [schoolNotifications, setSchoolNotifications] = useState([
    {
      id: "sn-001",
      title: "Fetcher Request Pending",
      message: "Elena Reyes requested Carla Mendoza as an authorized fetcher for Sofia Reyes.",
      time: "Today",
      type: "warning",
    },
  ])
  const [pickupRecords, setPickupRecords] = useState(INITIAL_RECORDS)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setPickupRecords((current) =>
        current.map((record) => {
          if (record.trackingStatus !== "Active") return record

          const nextProgress = Math.min(100, (record.trackingProgress || 0) + 3)
          return {
            ...record,
            trackingProgress: nextProgress,
            homeEtaMinutes:
              nextProgress >= 100
                ? 0
                : Math.max(1, Math.ceil((100 - nextProgress) / 5)),
            trackingStatus: nextProgress >= 100 ? "Arrived Home" : "Active",
          }
        })
      )
    }, 1100)

    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (schoolOffline) return

    const queuedRecords = pickupRecords.filter(
      (record) => record.syncStatus === "Queued for Sync"
    )
    if (queuedRecords.length === 0) return

    setPickupRecords((current) =>
      current.map((record) =>
        record.syncStatus === "Queued for Sync"
          ? { ...record, syncStatus: "Synced", notificationStatus: "Sent" }
          : record
      )
    )

    setParentNotifications((current) => {
      const existingRecordIds = new Set(
        current.map((notification) => notification.recordId).filter(Boolean)
      )
      const restoredNotifications = queuedRecords
        .filter((record) => !existingRecordIds.has(record.id))
        .map((record) => ({
          id: `pn-sync-${record.id}`,
          title: "Pickup Confirmed • Synced",
          message: `${record.studentName} was picked up by ${record.fetcherName} at ${record.time}.`,
          time: `Original pickup • ${record.date} • ${record.time}`,
          type: "success",
          recordId: record.id,
        }))
      return [...restoredNotifications, ...current]
    })
  }, [schoolOffline, pickupRecords])

  const resetSystem = () => {
    setStudents(INITIAL_STUDENTS)
    setFetchers(INITIAL_FETCHERS)
    setFetcherRequests(INITIAL_REQUESTS)
    setParentNotifications(INITIAL_PARENT_NOTIFICATIONS)
    setTeacherNotifications(INITIAL_TEACHER_NOTIFICATIONS)
    setSchoolNotifications([
      {
        id: "sn-001",
        title: "Fetcher Request Pending",
        message: "Elena Reyes requested Carla Mendoza as an authorized fetcher for Sofia Reyes.",
        time: "Today",
        type: "warning",
      },
    ])
    setPickupRecords(INITIAL_RECORDS)
    setSchoolOffline(false)
    setHomeLocations({
      "stu-001": { x: 82, y: 74, label: "Home", address: "Bagtas, Tanza, Cavite" },
      "stu-002": { x: 72, y: 68, label: "Home", address: "Bagtas, Tanza, Cavite" },
    })
  }

  const markFetcherArrived = (studentId) => {
    setStudents((current) =>
      current.map((student) =>
        student.id === studentId && student.status !== "Picked Up"
          ? { ...student, status: "Fetcher Arrived" }
          : student
      )
    )
  }

  const confirmPickup = ({
    studentId,
    fetcherId = null,
    fetcherName,
    relationship,
    verifiedBy,
    pickupMode = "Phone-to-Phone",
    credentialType = "digital",
    trackingEligible = false,
    offlineMode = schoolOffline,
  }) => {
    const student = students.find((item) => item.id === studentId) || students[0]
    const now = new Date()
    const time = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })

    const record = {
      id: `PK-2026-${String(pickupRecords.length + 1).padStart(4, "0")}`,
      studentId: student.id,
      studentName: student.name,
      fetcherId,
      fetcherName,
      relationship,
      time,
      date: now.toLocaleDateString([], { month: "long", day: "numeric", year: "numeric" }),
      verifiedBy,
      pickupMode,
      credentialType,
      offlineAtPickup: offlineMode,
      syncStatus: offlineMode ? "Queued for Sync" : "Synced",
      notificationStatus: offlineMode ? "Queued" : "Sent",
      smsStatus: offlineMode ? "Sent (Fallback)" : "Standby",
      trackingEligible,
      trackingStatus: trackingEligible ? "Active" : "Not Available",
      trackingProgress: trackingEligible ? 8 : 0,
      homeEtaMinutes: trackingEligible ? 14 : null,
      createdAt: now.getTime(),
    }

    setStudents((current) =>
      current.map((item) =>
        item.id === studentId ? { ...item, status: "Picked Up" } : item
      )
    )
    setPickupRecords((current) => [record, ...current])

    if (!offlineMode) {
      setParentNotifications((current) => [
        {
          id: `pn-${Date.now()}`,
          title: "Pickup Confirmed",
          message: `${student.name} was picked up by ${fetcherName} at ${time}.`,
          time: `Today • ${time}`,
          type: "success",
          recordId: record.id,
        },
        ...current,
      ])
    }


    setTeacherNotifications((current) => [
      {
        id: `tn-${Date.now()}`,
        title: offlineMode ? "Pickup Saved Locally" : "Student Picked Up",
        message: `${student.name} • ${student.grade} – ${student.section}`,
        time,
        type: "success",
        recordId: record.id,
      },
      ...current,
    ])

    return record
  }

  const submitFetcherRequest = ({ name, relationship, contact, studentId }) => {
    const request = {
      id: `req-${Date.now()}`,
      name,
      relationship,
      contact,
      studentId,
      requestedBy: DEMO_ACCOUNTS.parent.name,
      status: "Pending",
      accountCreated: false,
    }

    setFetcherRequests((current) => [request, ...current])
    setSchoolNotifications((current) => [
      {
        id: `sn-request-${Date.now()}`,
        title: "New Fetcher Request",
        message: `${DEMO_ACCOUNTS.parent.name} requested ${name} for ${students.find((student) => student.id === studentId)?.name || "a student"}.`,
        time: "Just now",
        type: "warning",
      },
      ...current,
    ])
    return request
  }

  const approveFetcherRequest = (requestId) => {
    const request = fetcherRequests.find((item) => item.id === requestId)
    if (!request || request.status !== "Pending") return null

    const baseUsername = request.name
      .toLowerCase()
      .replace(/[^a-z0-9 ]/g, "")
      .trim()
      .replace(/\s+/g, ".")
    const suffix = String(requestId).replace(/\D/g, "").slice(-2) || "26"
    const username = `${baseUsername}.${suffix}`
    const tempPassword = `SP-${String(request.contact).replace(/\D/g, "").slice(-4) || "4826"}`
    const fetcherId = `fet-${Date.now()}`
    const credential = `SP-2026-${String(fetchers.length + 70).padStart(4, "0")}`

    setFetcherRequests((current) =>
      current.map((item) =>
        item.id === requestId
          ? {
              ...item,
              status: "Approved",
              accountCreated: true,
              fetcherId,
              username,
              tempPassword,
            }
          : item
      )
    )

    setFetchers((current) => [
      ...current,
      {
        id: fetcherId,
        name: request.name,
        relationship: request.relationship,
        contact: request.contact,
        status: "Approved",
        accountStatus: "Active",
        username,
        password: tempPassword,
        temporaryPassword: true,
        credential,
        studentIds: [request.studentId],
        revokedStudentIds: [],
      },
    ])

    setParentNotifications((current) => [
      {
        id: `pn-approved-${Date.now()}`,
        title: "Fetcher Approved • Account Ready",
        message: `${request.name} was approved. Open Authorized Fetchers to view the temporary login credentials and share them privately with the fetcher.`,
        time: "Just now",
        type: "success",
        fetcherId,
        action: "fetcher-credentials",
      },
      ...current,
    ])

    setSchoolNotifications((current) => [
      {
        id: `sn-approved-${Date.now()}`,
        title: "Fetcher Account Created",
        message: `${request.name}'s limited SafePick account was created and the authorization was approved.`,
        time: "Just now",
        type: "success",
      },
      ...current,
    ])

    return { fetcherId, username, tempPassword }
  }

  const rejectFetcherRequest = (requestId) => {
    const request = fetcherRequests.find((item) => item.id === requestId)
    if (!request || request.status !== "Pending") return

    setFetcherRequests((current) =>
      current.map((item) =>
        item.id === requestId ? { ...item, status: "Rejected" } : item
      )
    )
    setParentNotifications((current) => [
      {
        id: `pn-reject-${Date.now()}`,
        title: "Fetcher Request Rejected",
        message: `${request.name} was not approved as an authorized fetcher for ${students.find((student) => student.id === request.studentId)?.name || "the selected student"}.`,
        time: "Just now",
        type: "danger",
      },
      ...current,
    ])
  }

  const revokeFetcherAuthorization = (fetcherId, studentId) => {
    const fetcher = fetchers.find((item) => item.id === fetcherId)
    const student = students.find((item) => item.id === studentId)
    if (!fetcher || !student || !fetcher.studentIds.includes(studentId)) return false

    setFetchers((current) =>
      current.map((item) =>
        item.id === fetcherId
          ? {
              ...item,
              studentIds: item.studentIds.filter((id) => id !== studentId),
              revokedStudentIds: Array.from(new Set([...(item.revokedStudentIds || []), studentId])),
            }
          : item
      )
    )

    setParentNotifications((current) => [
      {
        id: `pn-revoked-${Date.now()}`,
        title: "Fetcher Authorization Revoked",
        message: `${fetcher.name} can no longer pick up ${student.name}. The school was notified immediately.`,
        time: "Just now",
        type: "success",
      },
      ...current,
    ])

    setSchoolNotifications((current) => [
      {
        id: `sn-revoked-${Date.now()}`,
        title: "Authorization Revoked by Parent",
        message: `${DEMO_ACCOUNTS.parent.name} revoked ${fetcher.name}'s authorization for ${student.name}.`,
        time: "Just now",
        type: "danger",
      },
      ...current,
    ])
    return true
  }

  const changeFetcherPassword = (fetcherId, newPassword) => {
    setFetchers((current) =>
      current.map((fetcher) =>
        fetcher.id === fetcherId
          ? { ...fetcher, password: newPassword, temporaryPassword: false }
          : fetcher
      )
    )
  }

  const setFetcherAccountStatus = (fetcherId, accountStatus) => {
    setFetchers((current) =>
      current.map((fetcher) =>
        fetcher.id === fetcherId ? { ...fetcher, accountStatus } : fetcher
      )
    )
  }

  const validateLogin = (role, username, password) => {
    if (role === "fetcher") {
      const fetcher = fetchers.find(
        (item) => item.username.toLowerCase() === username.trim().toLowerCase()
      )
      if (!fetcher) return { ok: false, error: "Fetcher account not found." }
      if (fetcher.accountStatus !== "Active") {
        return { ok: false, error: "This fetcher account has been disabled by the school." }
      }
      if (fetcher.password !== password) {
        return { ok: false, error: "Incorrect username or password." }
      }
      return { ok: true, user: fetcher }
    }

    const account = DEMO_ACCOUNTS[role]
    if (!account) return { ok: false, error: "Unknown account role." }
    if (
      account.email.toLowerCase() !== username.trim().toLowerCase() ||
      account.password !== password
    ) {
      return { ok: false, error: "Incorrect username or password." }
    }
    return { ok: true, user: account }
  }

  return (
    <main className="site-shell">
      <header className="presentation-header">
        <div className="presentation-brand">
          <div className="presentation-logo">
            S
          </div>

          <div>
            <h1>
              SafePick App
            </h1>

            <p>
              STUDENT PICKUP VERIFICATION & MONITORING SYSTEM
            </p>

            <small className="brand-tagline">
              This is your safe pick for ensuring a safe pickup.
            </small>
          </div>
        </div>

        <div className="presentation-actions">
          <div className="mode-switch">
            <button
              type="button"
              className={
                mode === "presentation"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setMode("presentation")
              }
            >
              Phone-to-Phone
            </button>

            <button
              type="button"
              className={
                mode === "hardware"
                  ? "active"
                  : ""
              }
              onClick={() =>
                setMode("hardware")
              }
            >
              Hardware Device
            </button>
          </div>

          <button
            type="button"
            className="reset-control"
            onClick={resetSystem}
          >
            Reset Demo
          </button>
        </div>
      </header>

      {mode === "presentation" && (
        <PresentationMode
          leftRole={leftPhoneRole}
          setLeftRole={setLeftPhoneRole}
          rightRole={rightPhoneRole}
          setRightRole={setRightPhoneRole}
          students={students}
          fetchers={fetchers}
          fetcherRequests={fetcherRequests}
          parentNotifications={parentNotifications}
          teacherNotifications={teacherNotifications}
          schoolNotifications={schoolNotifications}
          pickupRecords={pickupRecords}
          homeLocations={homeLocations}
          setHomeLocations={setHomeLocations}
          markFetcherArrived={markFetcherArrived}
          confirmPickup={confirmPickup}
          submitFetcherRequest={submitFetcherRequest}
          approveFetcherRequest={approveFetcherRequest}
          rejectFetcherRequest={rejectFetcherRequest}
          revokeFetcherAuthorization={revokeFetcherAuthorization}
          validateLogin={validateLogin}
          changeFetcherPassword={changeFetcherPassword}
          setFetcherAccountStatus={setFetcherAccountStatus}
        />
      )}

      {mode === "hardware" && (
        <HardwareDeviceMode
          phoneRole={hardwarePhoneRole}
          setPhoneRole={setHardwarePhoneRole}
          schoolRole={hardwareSchoolRole}
          setSchoolRole={setHardwareSchoolRole}
          students={students}
          fetchers={fetchers}
          fetcherRequests={fetcherRequests}
          parentNotifications={parentNotifications}
          teacherNotifications={teacherNotifications}
          schoolNotifications={schoolNotifications}
          pickupRecords={pickupRecords}
          homeLocations={homeLocations}
          setHomeLocations={setHomeLocations}
          schoolOffline={schoolOffline}
          setSchoolOffline={setSchoolOffline}
          markFetcherArrived={markFetcherArrived}
          confirmPickup={confirmPickup}
          submitFetcherRequest={submitFetcherRequest}
          approveFetcherRequest={approveFetcherRequest}
          rejectFetcherRequest={rejectFetcherRequest}
          revokeFetcherAuthorization={revokeFetcherAuthorization}
          validateLogin={validateLogin}
          changeFetcherPassword={changeFetcherPassword}
          setFetcherAccountStatus={setFetcherAccountStatus}
        />
      )}
    </main>
  )
}

/* =========================================================
   PRESENTATION MODE
========================================================= */

function PresentationMode({
  leftRole,
  setLeftRole,
  rightRole,
  setRightRole,
  students,
  fetchers,
  fetcherRequests,
  parentNotifications,
  teacherNotifications,
  schoolNotifications,
  pickupRecords,
  homeLocations,
  setHomeLocations,
  markFetcherArrived,
  confirmPickup,
  submitFetcherRequest,
  approveFetcherRequest,
  rejectFetcherRequest,
  revokeFetcherAuthorization,
  validateLogin,
  changeFetcherPassword,
  setFetcherAccountStatus,
}) {
  const sharedProps = {
    students, fetchers, fetcherRequests, parentNotifications, teacherNotifications,
    schoolNotifications, pickupRecords, homeLocations, setHomeLocations,
    schoolOffline: false, markFetcherArrived, confirmPickup, submitFetcherRequest,
    approveFetcherRequest, rejectFetcherRequest, revokeFetcherAuthorization, validateLogin,
    changeFetcherPassword, setFetcherAccountStatus,
  }

  return (
    <>
      <section className="presentation-intro compact-intro">
        <div>
          <span className="eyebrow">INTERACTIVE SYSTEM VIEW</span>
          <h2>Phone-to-Phone Demo</h2>
          <p>
            Choose any SafePick role on either phone. Changing a role returns that device to its login screen, while all approved requests, pickup records, authorization changes, and notifications remain synchronized across the shared demo state.
          </p>
        </div>
      </section>

      <section className="phone-presentation two-phone-presentation">
        <DeviceColumn
          title={ROLE_NAMES[leftRole]}
          subtitle="DEVICE 01"
          role={leftRole}
          onRoleChange={setLeftRole}
        >
          <DeviceApp key={`phone-left-${leftRole}`} role={leftRole} {...sharedProps} />
        </DeviceColumn>

        <div className="phone-connector"><span>SHARED SAFEPICK STATE</span><strong>↔</strong></div>

        <DeviceColumn
          title={ROLE_NAMES[rightRole]}
          subtitle="DEVICE 02"
          role={rightRole}
          onRoleChange={setRightRole}
        >
          <DeviceApp key={`phone-right-${rightRole}`} role={rightRole} {...sharedProps} />
        </DeviceColumn>
      </section>
    </>
  )
}

/* =========================================================
   DEVICE WRAPPER
========================================================= */

function DeviceColumn({
  title,
  subtitle,
  children,
  role,
  onRoleChange,
  roleOptions = ["parent", "fetcher", "personnel", "admin"],
}) {
  return (
    <div className="device-column">
      <div className="device-heading">
        <div>
          <span className="eyebrow">{subtitle}</span>
          <h3>{title}</h3>
        </div>
        <span className="phone-chip">MOBILE</span>
      </div>

      {role && onRoleChange && (
        <label className="device-role-switcher">
          Device Role
          <select value={role} onChange={(event) => onRoleChange(event.target.value)}>
            {roleOptions.map((option) => (
              <option value={option} key={option}>{ROLE_NAMES[option]}</option>
            ))}
          </select>
        </label>
      )}

      {children}
    </div>
  )
}

function DeviceApp({
  role,
  students,
  fetchers,
  fetcherRequests,
  parentNotifications,
  teacherNotifications,
  schoolNotifications = [],
  pickupRecords,
  schoolOffline,
  markFetcherArrived,
  confirmPickup,
  submitFetcherRequest,
  approveFetcherRequest,
  rejectFetcherRequest,
  revokeFetcherAuthorization,
  validateLogin,
  changeFetcherPassword,
  setFetcherAccountStatus,
  homeLocations = {},
  setHomeLocations = () => {},
}) {
  const [loggedIn, setLoggedIn] = useState(false)
  const [sessionUser, setSessionUser] = useState(null)
  const [showWelcome, setShowWelcome] = useState(false)
  const [forcePasswordChange, setForcePasswordChange] = useState(false)

  const login = (user) => {
    setSessionUser(user)
    setLoggedIn(true)
    if (role === "fetcher" && user?.temporaryPassword) {
      setForcePasswordChange(true)
      setShowWelcome(false)
    } else {
      setShowWelcome(true)
    }
  }

  const logout = () => {
    setLoggedIn(false)
    setSessionUser(null)
    setShowWelcome(false)
    setForcePasswordChange(false)
  }

  return (
    <div className="phone-frame">
      <div className="phone-hardware"><span /></div>
      <div className="phone-screen">
        <PhoneStatusBar />

        {!loggedIn ? (
          <LoginScreen role={role} validateLogin={validateLogin} onLogin={login} />
        ) : forcePasswordChange && role === "fetcher" ? (
          <FirstLoginPasswordScreen
            fetcher={sessionUser}
            onSave={(newPassword) => {
              changeFetcherPassword(sessionUser.id, newPassword)
              setSessionUser({ ...sessionUser, password: newPassword, temporaryPassword: false })
              setForcePasswordChange(false)
              setShowWelcome(true)
            }}
            onLogout={logout}
          />
        ) : (
          <div className="logged-app">
            {role === "parent" && (
              <ParentApp
                students={students}
                fetchers={fetchers}
                fetcherRequests={fetcherRequests}
                pickupRecords={pickupRecords}
                notifications={parentNotifications}
                homeLocations={homeLocations}
                setHomeLocations={setHomeLocations}
                submitFetcherRequest={submitFetcherRequest}
                revokeFetcherAuthorization={revokeFetcherAuthorization}
                onLogout={logout}
              />
            )}

            {role === "fetcher" && (
              <FetcherApp
                fetcherId={sessionUser?.id}
                fetchers={fetchers}
                students={students}
                onLogout={logout}
              />
            )}

            {role === "personnel" && (
              <PersonnelApp
                students={students}
                fetchers={fetchers}
                pickupRecords={pickupRecords}
                schoolOffline={schoolOffline}
                markFetcherArrived={markFetcherArrived}
                confirmPickup={confirmPickup}
                onLogout={logout}
              />
            )}

            {role === "admin" && (
              <AdminApp
                students={students}
                fetchers={fetchers}
                fetcherRequests={fetcherRequests}
                pickupRecords={pickupRecords}
                schoolNotifications={schoolNotifications}
                approveFetcherRequest={approveFetcherRequest}
                rejectFetcherRequest={rejectFetcherRequest}
                setFetcherAccountStatus={setFetcherAccountStatus}
                onLogout={logout}
              />
            )}

            {showWelcome && (
              <WelcomeModal
                role={role}
                students={students}
                user={sessionUser}
                onClose={() => setShowWelcome(false)}
              />
            )}
          </div>
        )}
      </div>
    </div>
  )
}

/* =========================================================
   LOGIN
========================================================= */

function LoginScreen({ role, validateLogin, onLogin }) {
  const demo = DEMO_ACCOUNTS[role]
  const [email, setEmail] = useState(demo?.email || "")
  const [password, setPassword] = useState(demo?.password || "")
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState("")

  const submit = (event) => {
    event.preventDefault()
    if (!email.trim() || !password.trim()) {
      setError("Enter your username and password.")
      return
    }
    const result = validateLogin(role, email, password)
    if (!result?.ok) {
      setError(result?.error || "Unable to log in.")
      return
    }
    setError("")
    onLogin(result.user)
  }

  return (
    <div className="login-screen">
      <div className="login-brand">
        <div className="app-logo">S</div>
        <h2>SafePick App</h2>
        <p>Student Pickup Verification & Monitoring System</p>
        <small className="login-tagline">This is your safe pick for ensuring a safe pickup.</small>
      </div>

      <div className="login-role">
        Demo Account
        <strong>{ROLE_NAMES[role]}</strong>
      </div>

      <form className="login-form" onSubmit={submit}>
        <label>
          Email / Username
          <input
            value={email}
            onChange={(event) => {
              setEmail(event.target.value)
              if (error) setError("")
            }}
            placeholder="Enter username"
            autoComplete="username"
          />
        </label>

        <label>
          Password
          <div className="password-field">
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                if (error) setError("")
              }}
              placeholder="Enter password"
              autoComplete="current-password"
            />
            <button type="button" onClick={() => setShowPassword((value) => !value)}>
              {showPassword ? "HIDE" : "SHOW"}
            </button>
          </div>
        </label>

        {error && <div className="form-error">{error}</div>}

        <button type="submit" className="mobile-primary-button">LOGIN</button>
      </form>

      <div className="demo-credential-note">
        <strong>Demo credentials</strong>
        <span>{demo?.email}</span>
        <span>{demo?.password}</span>
      </div>

      <div className="registration-help">
        <strong>No account or not registered?</strong>
        <p>Parents, teachers and fetchers are registered through the school. Authorized fetcher accounts are activated only after school approval.</p>
      </div>
    </div>
  )
}

function FirstLoginPasswordScreen({ fetcher, onSave, onLogout }) {
  const [password, setPassword] = useState("")
  const [confirm, setConfirm] = useState("")
  const [error, setError] = useState("")

  const submit = (event) => {
    event.preventDefault()
    if (password.length < 6) {
      setError("Use at least 6 characters for the new password.")
      return
    }
    if (password !== confirm) {
      setError("The passwords do not match.")
      return
    }
    if (password === fetcher.password) {
      setError("Choose a new password instead of the temporary password.")
      return
    }
    onSave(password)
  }

  return (
    <div className="mobile-page first-login-page">
      <SubPageHeader title="Create New Password" subtitle="First login security step" />
      <div className="safe-info gold-info">
        The school-issued password is temporary. Create a private password before using the fetcher account.
      </div>
      <form className="mobile-form" onSubmit={submit}>
        <label>
          New Password
          <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} placeholder="At least 6 characters" />
        </label>
        <label>
          Confirm Password
          <input type="password" value={confirm} onChange={(event) => setConfirm(event.target.value)} placeholder="Repeat new password" />
        </label>
        {error && <div className="form-error">{error}</div>}
        <button type="submit" className="mobile-primary-button">SAVE & CONTINUE</button>
        <button type="button" className="mobile-secondary-button" onClick={onLogout}>CANCEL & LOG OUT</button>
      </form>
    </div>
  )
}

/* =========================================================
   WELCOME MODAL
========================================================= */

function WelcomeModal({ role, students, user, onClose }) {
  const account = user || DEMO_ACCOUNTS[role]

  return (
    <div className="modal-overlay">
      <div className="welcome-modal">
        <div className="welcome-check">✓</div>
        <span className="eyebrow">WELCOME TO SAFEPICK APP</span>
        <h3>Hello, {account?.name || "SafePick User"}.</h3>

        {role === "parent" && (
          <>
            <p>Students linked to your account:</p>
            <div className="welcome-students">
              {students
                .filter((student) => ["stu-001", "stu-002"].includes(student.id))
                .map((student) => (
                  <div key={student.id} className="welcome-student">
                    <strong>{student.name}</strong>
                    <span>{student.grade} • {student.section}</span>
                    <small>Student No. {student.studentNumber}</small>
                  </div>
                ))}
            </div>
          </>
        )}

        {role === "fetcher" && (
          <p>Your limited authorized-fetcher account is ready. You can view only your assigned pickup authorization and QR credential. Live trip viewing is reserved for the parent/guardian.</p>
        )}

        {role === "personnel" && <p>Your pickup verification account is ready.</p>}
        {role === "admin" && <p>Administrator tools, approvals, accounts, and school records are ready.</p>}

        <button type="button" className="mobile-primary-button" onClick={onClose}>CONTINUE</button>
      </div>
    </div>
  )
}

/* =========================================================
   PARENT APP
========================================================= */

function ParentApp({
  students,
  fetchers,
  fetcherRequests,
  pickupRecords,
  notifications,
  homeLocations,
  setHomeLocations,
  submitFetcherRequest,
  revokeFetcherAuthorization,
  onLogout,
}) {
  const linkedStudents = students.filter((student) => ["stu-001", "stu-002"].includes(student.id))
  const [selectedStudentId, setSelectedStudentId] = useState("stu-001")
  const [screen, setScreen] = useState("home")
  const [selectedRecordId, setSelectedRecordId] = useState(null)
  const [selectedFetcherId, setSelectedFetcherId] = useState(null)

  const selectedRecord = pickupRecords.find((record) => record.id === selectedRecordId)
  const selectedStudent = linkedStudents.find((student) => student.id === selectedStudentId) || linkedStudents[0]
  const relevantFetchers = fetchers.filter(
    (fetcher) =>
      fetcher.studentIds.includes(selectedStudent.id) ||
      (fetcher.revokedStudentIds || []).includes(selectedStudent.id)
  )
  const selectedFetcher = fetchers.find((fetcher) => fetcher.id === selectedFetcherId)
  const requestHistory = fetcherRequests.filter(
    (request) => request.studentId === selectedStudent.id && ["Pending", "Rejected"].includes(request.status)
  )
  const latestPickupRecord = pickupRecords.find((record) => record.studentId === selectedStudent.id)
  const pendingOfflineSync = latestPickupRecord?.syncStatus === "Queued for Sync"
  const parentVisibleStudent = pendingOfflineSync
    ? { ...selectedStudent, status: "Waiting for Pickup" }
    : selectedStudent

  return (
    <RoleLayout
      bottomNav={
        <BottomNav
          items={[
            { key: "home", label: "HOME", symbol: "⌂" },
            { key: "notifications", label: "NOTIFICATIONS", symbol: "●" },
            { key: "settings", label: "SETTINGS", symbol: "⚙" },
          ]}
          active={["home", "notifications", "settings"].includes(screen) ? screen : ""}
          onChange={setScreen}
        />
      }
    >
      {screen === "home" && (
        <ParentHome
          selectedStudent={parentVisibleStudent}
          linkedStudents={linkedStudents}
          selectedStudentId={selectedStudentId}
          setSelectedStudentId={setSelectedStudentId}
          onFetchers={() => setScreen("fetchers")}
          onQr={() => setScreen("qr")}
          onHomeLocation={() => setScreen("home-location")}
        />
      )}

      {screen === "fetchers" && (
        <ParentFetchers
          student={selectedStudent}
          fetchers={relevantFetchers}
          pendingRequests={requestHistory}
          onBack={() => setScreen("home")}
          onRequest={() => setScreen("request")}
          onOpen={(fetcher) => {
            setSelectedFetcherId(fetcher.id)
            setScreen("fetcher-detail")
          }}
        />
      )}

      {screen === "fetcher-detail" && selectedFetcher && (
        <ParentFetcherDetail
          fetcher={selectedFetcher}
          student={selectedStudent}
          onBack={() => setScreen("fetchers")}
          onRevoke={() => {
            const ok = window.confirm(`Revoke ${selectedFetcher.name}'s authorization for ${selectedStudent.name}? The school will be notified and this authorization will stop working immediately.`)
            if (!ok) return
            revokeFetcherAuthorization(selectedFetcher.id, selectedStudent.id)
          }}
        />
      )}

      {screen === "request" && (
        <FetcherRequestForm
          student={selectedStudent}
          onBack={() => setScreen("fetchers")}
          onSubmit={(data) => {
            submitFetcherRequest({ ...data, studentId: selectedStudent.id })
            setScreen("request-success")
          }}
        />
      )}

      {screen === "request-success" && <RequestSuccess onDone={() => setScreen("fetchers")} />}

      {screen === "qr" && <ParentQr student={selectedStudent} onBack={() => setScreen("home")} />}

      {screen === "home-location" && (
        <HomeLocationScreen
          student={selectedStudent}
          location={homeLocations[selectedStudent.id]}
          onBack={() => setScreen("home")}
          onSave={(location) => {
            setHomeLocations((current) => ({ ...current, [selectedStudent.id]: location }))
            setScreen("home")
          }}
        />
      )}

      {screen === "tracking" && selectedRecord && (
        selectedRecord.trackingEligible ? (
          <TripTrackingScreen
            record={selectedRecord}
            homeLocation={homeLocations[selectedRecord.studentId]}
            onBack={() => setScreen("notifications")}
          />
        ) : (
          <PickupRecordScreen record={selectedRecord} onBack={() => setScreen("notifications")} />
        )
      )}

      {screen === "notifications" && (
        <NotificationScreen
          title="Notifications"
          notifications={notifications}
          onOpen={(notification) => {
            if (notification.recordId) {
              const record = pickupRecords.find((item) => item.id === notification.recordId)
              if (!record) return
              setSelectedRecordId(record.id)
              setScreen("tracking")
              return
            }
            if (notification.action === "fetcher-credentials" && notification.fetcherId) {
              const fetcher = fetchers.find((item) => item.id === notification.fetcherId)
              if (!fetcher) return
              setSelectedFetcherId(fetcher.id)
              const linkedStudent = linkedStudents.find((student) => fetcher.studentIds.includes(student.id))
              if (linkedStudent) setSelectedStudentId(linkedStudent.id)
              setScreen("fetcher-detail")
            }
          }}
        />
      )}

      {screen === "settings" && <SettingsScreen role="Parent / Guardian" onLogout={onLogout} />}
    </RoleLayout>
  )
}

function ParentHome({
  selectedStudent,
  linkedStudents,
  selectedStudentId,
  setSelectedStudentId,
  onFetchers,
  onQr,
  onHomeLocation,
}) {
  return (
    <div className="mobile-page">
      <AppHeader title={`Good afternoon, ${DEMO_ACCOUNTS.parent.name.split(" ")[0]}`} subtitle="Parent / Guardian" />

      <div className="student-selector-card">
        <label>
          Linked Student
          <select value={selectedStudentId} onChange={(event) => setSelectedStudentId(event.target.value)}>
            {linkedStudents.map((student) => (
              <option value={student.id} key={student.id}>{student.name}</option>
            ))}
          </select>
        </label>

        <div className="selected-student">
          <Avatar initials={getInitials(selectedStudent.name)} tone="blue" />
          <div>
            <strong>{selectedStudent.name}</strong>
            <span>{selectedStudent.grade} • {selectedStudent.section}</span>
            <StatusPill text={selectedStudent.status} tone={statusTone(selectedStudent.status)} />
          </div>
        </div>
      </div>

      <div className="home-action-grid">
        <button type="button" className="large-home-action" onClick={onFetchers}>
          <span className="large-action-icon">👥</span>
          <strong>Authorized Fetchers</strong>
          <p>Request, view, or revoke people authorized to pick up your child.</p>
          <small>OPEN →</small>
        </button>

        <button type="button" className="large-home-action parent-qr-action" onClick={onQr}>
          <span className="large-action-icon">▣</span>
          <strong>My QR</strong>
          <p>Show your personal pickup credential when you personally fetch your child.</p>
          <small>SHOW QR →</small>
        </button>

        <button type="button" className="large-home-action home-location-action" onClick={onHomeLocation}>
          <span className="large-action-icon">⌖</span>
          <strong>Home Location</strong>
          <p>Choose the destination used for optional post-pickup monitoring.</p>
          <small>SET PIN →</small>
        </button>
      </div>

      <div className="tip-card gold-tip">
        <strong>Pickup notifications stay in Notifications</strong>
        <p>After a release, SafePick sends a simple pickup notification. Live location opens only if you tap that notification and choose to view the trip.</p>
      </div>
    </div>
  )
}

function HomeLocationScreen({ student, location, onBack, onSave }) {
  const [draft, setDraft] = useState(location || { x: 82, y: 74, label: "Home", address: "Bagtas, Tanza, Cavite" })
  const [dragging, setDragging] = useState(false)

  const movePin = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    const clientX = event.clientX ?? event.touches?.[0]?.clientX
    const clientY = event.clientY ?? event.touches?.[0]?.clientY
    if (clientX == null || clientY == null) return
    const x = Math.min(96, Math.max(4, ((clientX - rect.left) / rect.width) * 100))
    const y = Math.min(92, Math.max(8, ((clientY - rect.top) / rect.height) * 100))
    setDraft((current) => ({ ...current, x, y }))
  }

  return (
    <div className="mobile-page">
      <SubPageHeader title="Home Location" subtitle={student.name} onBack={onBack} />

      <div className="safe-info gold-info">Drag the pin or tap anywhere on the map to choose the registered home/destination used for optional post-pickup monitoring.</div>

      <div
        className="home-pin-map"
        onPointerDown={(event) => { setDragging(true); event.currentTarget.setPointerCapture?.(event.pointerId); movePin(event) }}
        onPointerMove={(event) => { if (dragging) movePin(event) }}
        onPointerUp={() => setDragging(false)}
        onPointerCancel={() => setDragging(false)}
      >
        <div className="home-map-road road-a" />
        <div className="home-map-road road-b" />
        <div className="home-map-road road-c" />
        <div className="home-map-block block-a" />
        <div className="home-map-block block-b" />
        <div className="home-map-block block-c" />
        <div className="home-map-block block-d" />
        <div className="school-map-marker">S</div>
        <button
          type="button"
          className="draggable-home-pin"
          style={{ left: `${draft.x}%`, top: `${draft.y}%` }}
          aria-label="Move registered home pin"
          onClick={(event) => event.stopPropagation()}
        >
          <span>H</span>
          <small>HOME</small>
        </button>
      </div>

      <div className="mobile-form home-location-form">
        <label>
          Location Label
          <input value={draft.label} onChange={(event) => setDraft((current) => ({ ...current, label: event.target.value }))} placeholder="Home" />
        </label>
        <label>
          Address / Destination Note
          <input value={draft.address} onChange={(event) => setDraft((current) => ({ ...current, address: event.target.value }))} placeholder="Bagtas, Tanza, Cavite" />
        </label>
      </div>

      <button type="button" className="mobile-primary-button" onClick={() => onSave(draft)}>SAVE AS HOME</button>
      <button type="button" className="mobile-secondary-button" onClick={onBack}>CANCEL</button>
    </div>
  )
}

function ParentFetchers({ student, fetchers, pendingRequests, onBack, onRequest, onOpen }) {
  return (
    <div className="mobile-page">
      <SubPageHeader title="Authorized Fetchers" subtitle={student.name} onBack={onBack} />

      <div className="stack-list">
        {fetchers.length === 0 && <EmptyState text="No approved fetchers for this student." />}
        {fetchers.map((fetcher) => {
          const revoked = (fetcher.revokedStudentIds || []).includes(student.id)
          return (
            <button type="button" className="person-list-button" key={fetcher.id} onClick={() => onOpen(fetcher)}>
              <PersonCard
                name={fetcher.name}
                subtitle={`${fetcher.relationship} • ${fetcher.accountStatus}`}
                status={revoked ? "REVOKED" : "AUTHORIZED"}
                tone={revoked ? "danger" : "success"}
              />
              <span className="list-arrow">→</span>
            </button>
          )
        })}

        {pendingRequests.map((request) => (
          <PersonCard
            key={request.id}
            name={request.name}
            subtitle={request.relationship}
            status={request.status === "Rejected" ? "REJECTED BY SCHOOL" : "PENDING SCHOOL APPROVAL"}
            tone={request.status === "Rejected" ? "danger" : "warning"}
          />
        ))}
      </div>

      <button type="button" className="mobile-primary-button" onClick={onRequest}>+ REQUEST NEW FETCHER</button>
      <div className="safe-info">The school creates/activates the fetcher account before the authorization becomes active.</div>
    </div>
  )
}

function ParentFetcherDetail({ fetcher, student, onBack, onRevoke }) {
  const revoked = (fetcher.revokedStudentIds || []).includes(student.id)
  const active = fetcher.studentIds.includes(student.id) && fetcher.accountStatus === "Active"

  const copyCredentials = async () => {
    const text = `SafePick Authorized Fetcher\nUsername: ${fetcher.username}\nTemporary Password: ${fetcher.password}`
    try {
      await navigator.clipboard.writeText(text)
      window.alert("Temporary login credentials copied.")
    } catch {
      window.alert(text)
    }
  }

  return (
    <div className="mobile-page">
      <SubPageHeader title="Fetcher Authorization" subtitle={student.name} onBack={onBack} />

      <div className="fetcher-profile-card parent-manage-card">
        <Avatar initials={getInitials(fetcher.name)} tone="blue" xlarge />
        <h3>{fetcher.name}</h3>
        <p>{fetcher.relationship}</p>
        <StatusPill text={revoked ? "REVOKED" : active ? "AUTHORIZED" : "INACTIVE"} tone={revoked ? "danger" : active ? "success" : "warning"} />
      </div>

      <div className="detail-card">
        <DataRow label="Contact" value={fetcher.contact} />
        <DataRow label="Account" value={fetcher.accountStatus} />
        <DataRow label="QR Credential" value={fetcher.credential} />
        <DataRow label="Authorized Student" value={student.name} />
      </div>

      {fetcher.temporaryPassword ? (
        <div className="credential-share-card">
          <span className="eyebrow">SCHOOL-CREATED LOGIN</span>
          <p>Give these temporary credentials privately to the approved fetcher. The fetcher must create a new password on first login.</p>
          <DataRow label="Username" value={fetcher.username} />
          <DataRow label="Temporary Password" value={fetcher.password} />
          <button type="button" className="mobile-secondary-button" onClick={copyCredentials}>COPY LOGIN CREDENTIALS</button>
        </div>
      ) : (
        <div className="safe-info">The fetcher already changed the temporary password. Their current password is private and cannot be viewed by the parent.</div>
      )}

      {!revoked && active ? (
        <button type="button" className="mobile-danger-button" onClick={onRevoke}>REVOKE AUTHORIZATION FOR {student.name.toUpperCase()}</button>
      ) : (
        <div className="safe-info danger-info">This authorization is no longer valid. The old QR cannot authorize pickup of this student.</div>
      )}
    </div>
  )
}

function FetcherRequestForm({
  student,
  onBack,
  onSubmit,
}) {
  const [name, setName] =
    useState("")

  const [relationship, setRelationship] =
    useState("")

  const [contact, setContact] =
    useState("")

  const [error, setError] =
    useState("")

  const [photoName, setPhotoName] = useState("")

  const submit = (event) => {
    event.preventDefault()

    if (!name.trim() || !relationship.trim() || !contact.trim()) {
      setError("Complete all required information.")
      return
    }

    const digits = contact.replace(/\D/g, "")
    if (digits.length < 10 || digits.length > 13) {
      setError("Enter a valid contact number.")
      return
    }

    if (name.trim().length < 3) {
      setError("Enter the fetcher's complete name.")
      return
    }

    setError("")
    onSubmit({
      name: name.trim(),
      relationship: relationship.trim(),
      contact: contact.trim(),
    })
  }

  return (
    <div className="mobile-page">
      <SubPageHeader
        title="Request New Fetcher"
        subtitle={student.name}
        onBack={onBack}
      />

      <form
        className="mobile-form"
        onSubmit={submit}
      >
        <label>
          Full Name

          <input
            value={name}
            onChange={(event) =>
              setName(event.target.value)
            }
            placeholder="Fetcher full name"
          />
        </label>

        <label>
          Relationship

          <input
            value={relationship}
            onChange={(event) =>
              setRelationship(
                event.target.value
              )
            }
            placeholder="Example: Aunt"
          />
        </label>

        <label>
          Contact Number

          <input
            value={contact}
            onChange={(event) =>
              setContact(
                event.target.value
              )
            }
            placeholder="09XX XXX XXXX"
          />
        </label>

        <label>
          Fetcher Photo
          <div className="upload-placeholder functional-upload">
            <input
              type="file"
              accept="image/*"
              onChange={(event) => setPhotoName(event.target.files?.[0]?.name || "")}
            />
            <strong>{photoName ? "PHOTO SELECTED" : "UPLOAD PHOTO"}</strong>
            <span>{photoName || "Optional in this prototype demo"}</span>
          </div>
        </label>

        {error && (
          <div className="form-error">
            {error}
          </div>
        )}

        <button
          type="submit"
          className="mobile-primary-button"
        >
          SUBMIT REQUEST
        </button>
      </form>
    </div>
  )
}

function RequestSuccess({
  onDone,
}) {
  return (
    <CenteredState
      icon="✓"
      tone="success"
      eyebrow="REQUEST SUBMITTED"
      title="School approval required"
      description="The requested fetcher must be reviewed and approved by the school administrator before becoming active."
      buttonText="DONE"
      onButton={onDone}
    />
  )
}

function ParentQr({
  student,
  onBack,
}) {
  return (
    <div className="mobile-page">
      <SubPageHeader
        title="My QR"
        subtitle="Elena Reyes • Pickup Credential"
        onBack={onBack}
      />

      <div className="credential-card">
        <div className="credential-top">
          <div>
            <span>
              SAFEPICK
            </span>

            <strong>
              MY QR
            </strong>
          </div>

          <StatusPill
            text="ACTIVE"
            tone="success"
          />
        </div>

        <Avatar
          initials="ER"
          tone="blue"
          large
        />

        <h3>
          Elena Reyes
        </h3>

        <p>
          Mother
        </p>

        <FakeQr />

        <div className="credential-code">
          SP-2026-P001
        </div>

        <div className="credential-student">
          <span>
            AUTHORIZED STUDENT
          </span>

          <strong>
            {student.name}
          </strong>

          <small>
            {student.grade} •{" "}
            {student.section}
          </small>
        </div>
      </div>

      <div className="button-stack">
        <button
          type="button"
          className="mobile-primary-button"
          onClick={() => {
            window.alert(
              "Prototype: Digital QR saved to this device."
            )
          }}
        >
          SAVE DIGITAL QR
        </button>

        <button
          type="button"
          className="mobile-secondary-button"
          onClick={onBack}
        >
          BACK TO HOME
        </button>
      </div>

      <div className="tip-card gold-tip">
        <strong>
          Official printed QR
        </strong>

        <p>
          Only Abraham's Faith Academy can
          generate and print an official physical
          pickup credential. Contact the school if
          a fetcher needs a printed copy.
        </p>
      </div>
    </div>
  )
}



/* =========================================================
   AUTHORIZED FETCHER APP
========================================================= */

function FetcherApp({ fetcherId, fetchers, students, onLogout }) {
  const fetcher = fetchers.find((item) => item.id === fetcherId)
  const [screen, setScreen] = useState("home")
  const [selectedStudentId, setSelectedStudentId] = useState(null)
  const [selectedRecordId, setSelectedRecordId] = useState(null)

  if (!fetcher) {
    return (
      <CenteredState
        icon="!"
        tone="danger"
        eyebrow="ACCOUNT ERROR"
        title="Fetcher account unavailable"
        description="The account could not be loaded. Log out and try again or contact the school administrator."
        buttonText="LOG OUT"
        onButton={onLogout}
      />
    )
  }

  if (fetcher.accountStatus !== "Active") {
    return (
      <CenteredState
        icon="✕"
        tone="danger"
        eyebrow="ACCOUNT DISABLED"
        title="Access has been disabled"
        description="The school administrator disabled this SafePick fetcher account. QR credentials and pickup access are unavailable."
        buttonText="LOG OUT"
        onButton={onLogout}
      />
    )
  }

  const activeStudents = students.filter((student) => fetcher.studentIds.includes(student.id))
  const revokedStudents = students.filter((student) => (fetcher.revokedStudentIds || []).includes(student.id))
  const selectedStudent =
    activeStudents.find((student) => student.id === selectedStudentId) || activeStudents[0]
  return (
    <RoleLayout
      bottomNav={
        <BottomNav
          items={[
            { key: "home", label: "HOME", symbol: "⌂" },
            { key: "pickup", label: "PICKUP", symbol: "▣" },
            { key: "settings", label: "SETTINGS", symbol: "⚙" },
          ]}
          active={["home", "pickup", "settings"].includes(screen) ? screen : ""}
          onChange={setScreen}
        />
      }
    >
      {screen === "home" && (
        <FetcherHome
          fetcher={fetcher}
          activeStudents={activeStudents}
          revokedStudents={revokedStudents}
          onShowQr={() => setScreen("qr")}
          onPickup={() => setScreen("pickup")}
        />
      )}

      {screen === "qr" && (
        <FetcherQr
          fetcher={fetcher}
          students={activeStudents}
          selectedStudent={selectedStudent}
          selectedStudentId={selectedStudent?.id || ""}
          setSelectedStudentId={setSelectedStudentId}
          onBack={() => setScreen("home")}
        />
      )}

      {screen === "pickup" && (
        <FetcherPickupAssignments
          fetcher={fetcher}
          activeStudents={activeStudents}
          revokedStudents={revokedStudents}
          onShowQr={(studentId) => {
            setSelectedStudentId(studentId)
            setScreen("qr")
          }}
        />
      )}

      {screen === "settings" && <SettingsScreen role="Authorized Fetcher" onLogout={onLogout} />}
    </RoleLayout>
  )
}

function FetcherHome({ fetcher, activeStudents, revokedStudents, onShowQr, onPickup }) {
  return (
    <div className="mobile-page">
      <AppHeader title={`Hello, ${fetcher.name.split(" ")[0]}`} subtitle="Authorized Fetcher • Limited Access" />

      <div className="fetcher-account-banner">
        <div>
          <span className="eyebrow">ACCOUNT STATUS</span>
          <strong>{fetcher.name}</strong>
          <small>{fetcher.relationship}</small>
        </div>
        <StatusPill text="ACTIVE" tone="success" />
      </div>

      <div className="assignment-card">
        <div className="section-card-heading">
          <div>
            <span className="eyebrow">AUTHORIZED PICKUPS</span>
            <h3>{activeStudents.length} active assignment{activeStudents.length === 1 ? "" : "s"}</h3>
          </div>
        </div>

        {activeStudents.length === 0 ? (
          <div className="safe-info danger-info">You currently have no active student authorization. Your QR cannot be used to release a student.</div>
        ) : (
          activeStudents.map((student) => (
            <div className="fetcher-student-row" key={student.id}>
              <Avatar initials={getInitials(student.name)} tone="soft" />
              <div>
                <strong>{student.name}</strong>
                <span>{student.grade} • {student.section}</span>
              </div>
              <StatusPill text="AUTHORIZED" tone="success" />
            </div>
          ))
        )}

        {revokedStudents.length > 0 && (
          <div className="revoked-summary">
            <strong>Revoked authorization</strong>
            {revokedStudents.map((student) => <span key={student.id}>{student.name} • QR no longer valid for this student</span>)}
          </div>
        )}
      </div>

      <button type="button" className="mobile-primary-button" onClick={onShowQr} disabled={activeStudents.length === 0}>
        SHOW MY PICKUP QR
      </button>
      <button type="button" className="mobile-secondary-button" onClick={onPickup}>VIEW PICKUP ASSIGNMENTS</button>

      <div className="tip-card gold-tip">
        <strong>Location sharing only</strong>
        <p>After the school confirms release, this registered phone may provide GPS data for the parent/guardian. The authorized fetcher cannot open or view the live tracking map.</p>
      </div>
    </div>
  )
}

function FetcherQr({ fetcher, students, selectedStudent, selectedStudentId, setSelectedStudentId, onBack }) {
  if (students.length === 0 || !selectedStudent) {
    return (
      <div className="mobile-page">
        <SubPageHeader title="My Pickup QR" subtitle="Authorized Fetcher" onBack={onBack} />
        <CenteredState
          icon="✕"
          tone="danger"
          eyebrow="NO ACTIVE AUTHORIZATION"
          title="QR unavailable"
          description="You are not currently authorized to pick up a student. Contact the parent/guardian or school if you believe this is incorrect."
          buttonText="BACK"
          onButton={onBack}
        />
      </div>
    )
  }

  return (
    <div className="mobile-page">
      <SubPageHeader title="My Pickup QR" subtitle="Authorized Fetcher Credential" onBack={onBack} />

      {students.length > 1 && (
        <label className="student-qr-selector">
          Authorized Student
          <select value={selectedStudentId} onChange={(event) => setSelectedStudentId(event.target.value)}>
            {students.map((student) => <option value={student.id} key={student.id}>{student.name}</option>)}
          </select>
        </label>
      )}

      <div className="credential-card fetcher-credential-card">
        <div className="credential-top">
          <div>
            <span>SAFEPICK</span>
            <strong>AUTHORIZED FETCHER PASS</strong>
          </div>
          <StatusPill text="ACTIVE" tone="success" />
        </div>

        <Avatar initials={getInitials(fetcher.name)} tone="blue" large />
        <h3>{fetcher.name}</h3>
        <p>{fetcher.relationship}</p>
        <FakeQr />
        <div className="credential-code">{fetcher.credential}</div>

        <div className="credential-student">
          <span>AUTHORIZED STUDENT</span>
          <strong>{selectedStudent.name}</strong>
          <small>{selectedStudent.grade} • {selectedStudent.section}</small>
        </div>
      </div>

      <div className="safe-info gold-info">Present this QR to the teacher/school personnel. The QR only retrieves your current school authorization; the teacher still makes the final release decision.</div>
    </div>
  )
}

function FetcherPickupAssignments({ fetcher, activeStudents, revokedStudents, onShowQr }) {
  return (
    <div className="mobile-page">
      <AppHeader title="My Pickups" subtitle={`${fetcher.name} • Limited Access`} />

      <div className="stack-list">
        {activeStudents.map((student) => (
          <div className="admin-request-card" key={student.id}>
            <div className="request-person">
              <Avatar initials={getInitials(student.name)} tone="soft" />
              <div>
                <strong>{student.name}</strong>
                <span>{student.grade} • {student.section}</span>
              </div>
              <StatusPill text="ACTIVE" tone="success" />
            </div>
            <button type="button" className="mobile-primary-button" onClick={() => onShowQr(student.id)}>SHOW QR</button>
          </div>
        ))}

        {revokedStudents.map((student) => (
          <div className="admin-request-card revoked-card" key={student.id}>
            <div className="request-person">
              <Avatar initials={getInitials(student.name)} tone="soft" />
              <div>
                <strong>{student.name}</strong>
                <span>Authorization removed by parent/guardian</span>
              </div>
              <StatusPill text="REVOKED" tone="danger" />
            </div>
          </div>
        ))}

        {activeStudents.length === 0 && revokedStudents.length === 0 && <EmptyState text="No pickup assignments." />}
      </div>
    </div>
  )
}

/* =========================================================
   HARDWARE DEVICE MODE
========================================================= */

function HardwareDeviceMode({
  phoneRole,
  setPhoneRole,
  schoolRole,
  setSchoolRole,
  students,
  fetchers,
  fetcherRequests,
  parentNotifications,
  teacherNotifications,
  schoolNotifications,
  pickupRecords,
  homeLocations,
  setHomeLocations,
  schoolOffline,
  setSchoolOffline,
  markFetcherArrived,
  confirmPickup,
  submitFetcherRequest,
  approveFetcherRequest,
  rejectFetcherRequest,
  revokeFetcherAuthorization,
  validateLogin,
  changeFetcherPassword,
  setFetcherAccountStatus,
}) {
  const sharedProps = {
    students, fetchers, fetcherRequests, parentNotifications, teacherNotifications,
    schoolNotifications, pickupRecords, homeLocations, setHomeLocations, schoolOffline,
    markFetcherArrived, confirmPickup, submitFetcherRequest, approveFetcherRequest,
    rejectFetcherRequest, revokeFetcherAuthorization, validateLogin, changeFetcherPassword,
    setFetcherAccountStatus,
  }

  return (
    <section className="hardware-device-section">
      <div className="hardware-presentation-head">
        <div>
          <span className="eyebrow">SCHOOL HARDWARE + ROLE-SWITCHABLE PHONE</span>
          <h2>SafePick Local Pickup Station</h2>
          <p>
            The school hardware can be used by Teacher / School Personnel or a School Administrator. The phone beside it can be switched to any SafePick role. Both views share the same synchronized demo state.
          </p>
        </div>
        <button
          type="button"
          className={schoolOffline ? "hardware-internet-button offline" : "hardware-internet-button"}
          onClick={() => setSchoolOffline((value) => !value)}
        >
          {schoolOffline ? "INTERNET BACK" : "TURN INTERNET OFF"}
        </button>
      </div>

      <div className="hardware-pair-layout">
        <div className="hardware-station-column">
          <div className="hardware-role-heading">
            <div>
              <span className="eyebrow">HARDWARE VIEW</span>
              <h3>{ROLE_NAMES[schoolRole]}</h3>
            </div>
            <label className="hardware-role-switcher">
              Hardware Role
              <select value={schoolRole} onChange={(event) => setSchoolRole(event.target.value)}>
                <option value="personnel">Teacher / School Personnel</option>
                <option value="admin">School Administrator</option>
              </select>
            </label>
          </div>

          {schoolRole === "personnel" ? (
            <HardwareStationApp
              key="hardware-personnel"
              students={students}
              fetchers={fetchers}
              pickupRecords={pickupRecords}
              schoolOffline={schoolOffline}
              markFetcherArrived={markFetcherArrived}
              confirmPickup={confirmPickup}
              validateLogin={validateLogin}
            />
          ) : (
            <HardwareAdminApp key="hardware-admin" {...sharedProps} />
          )}
        </div>

        <div className="hardware-pair-arrow">
          <span>SYNCED</span>
          <strong>↔</strong>
        </div>

        <DeviceColumn
          title={ROLE_NAMES[phoneRole]}
          subtitle="PHONE VIEW"
          role={phoneRole}
          onRoleChange={setPhoneRole}
        >
          <DeviceApp key={`hardware-phone-${phoneRole}`} role={phoneRole} {...sharedProps} />
        </DeviceColumn>
      </div>

      <div className="hardware-demo-note">
        <strong>Offline behavior:</strong>
        <span>
          Teacher hardware can save a pickup locally. When internet returns, the queued record synchronizes while preserving the original pickup time. Printed QR pickup remains verifiable but cannot provide live GPS by itself.
        </span>
      </div>
    </section>
  )
}

function HardwareAdminApp({
  students, fetchers, fetcherRequests, pickupRecords, schoolNotifications,
  approveFetcherRequest, rejectFetcherRequest, setFetcherAccountStatus, validateLogin, schoolOffline,
}) {
  const [loggedIn, setLoggedIn] = useState(false)
  const [loginError, setLoginError] = useState("")

  return (
    <div className="tablet-device-frame admin-tablet-frame">
      <div className="tablet-device-topbar">
        <span className="tablet-camera" />
        <div>
          <strong>ABRAHAM'S FAITH ACADEMY INC.</strong>
          <small>SafePick App • School Administration Terminal</small>
        </div>
        <StatusPill text={schoolOffline ? "OFFLINE / LOCAL" : "ONLINE"} tone={schoolOffline ? "warning" : "success"} />
      </div>
      <div className="tablet-screen tablet-admin-screen">
        {!loggedIn ? (
          <HardwareRoleLogin
            role="admin"
            error={loginError}
            onLogin={(username, password) => {
              const result = validateLogin("admin", username, password)
              if (!result?.ok) { setLoginError(result?.error || "Unable to log in."); return }
              setLoginError("")
              setLoggedIn(true)
            }}
          />
        ) : (
          <AdminApp
            students={students}
            fetchers={fetchers}
            fetcherRequests={fetcherRequests}
            pickupRecords={pickupRecords}
            schoolNotifications={schoolNotifications}
            approveFetcherRequest={approveFetcherRequest}
            rejectFetcherRequest={rejectFetcherRequest}
            setFetcherAccountStatus={setFetcherAccountStatus}
            onLogout={() => setLoggedIn(false)}
          />
        )}
      </div>
    </div>
  )
}

function HardwareStationApp({
  students,
  fetchers,
  pickupRecords,
  schoolOffline,
  markFetcherArrived,
  confirmPickup,
  validateLogin,
}) {
  const [loggedIn, setLoggedIn] = useState(false)
  const [loginError, setLoginError] = useState("")
  const [screen, setScreen] = useState("station")
  const [selectedStudentId, setSelectedStudentId] = useState(null)
  const [lastRecordId, setLastRecordId] = useState(null)
  const [credentialType, setCredentialType] = useState("printed")

  const scannedFetcher = fetchers.find((fetcher) => fetcher.id === "fet-001") || fetchers[0]
  const selectedStudent = students.find((student) => student.id === selectedStudentId)
  const authorizedStudents = scannedFetcher
    ? students.filter((student) => scannedFetcher.studentIds.includes(student.id))
    : []
  const lastRecord = pickupRecords.find((record) => record.id === lastRecordId)

  const chooseScannedStudent = (studentId) => {
    setSelectedStudentId(studentId)
    markFetcherArrived(studentId)
    setScreen("verification")
  }

  const scanCredential = (type) => {
    setCredentialType(type)
    if (!scannedFetcher || scannedFetcher.accountStatus !== "Active" || authorizedStudents.length === 0) {
      setScreen("scan-invalid")
      return
    }
    setScreen("scan-valid")
  }

  const completePickup = () => {
    if (!selectedStudent || !scannedFetcher) return
    const record = confirmPickup({
      studentId: selectedStudent.id,
      fetcherId: scannedFetcher.id,
      fetcherName: scannedFetcher.name,
      relationship: scannedFetcher.relationship,
      verifiedBy: DEMO_ACCOUNTS.personnel.name,
      pickupMode: "Hardware Pickup Station",
      credentialType,
      trackingEligible: credentialType === "digital" && scannedFetcher.accountStatus === "Active",
      offlineMode: schoolOffline,
    })
    setLastRecordId(record.id)
    setScreen("success")
  }

  const syncRestored =
    lastRecord?.offlineAtPickup && !schoolOffline && lastRecord?.syncStatus === "Synced"

  return (
    <div className="tablet-device-frame">
      <div className="tablet-device-topbar">
        <span className="tablet-camera" />
        <div>
          <strong>ABRAHAM'S FAITH ACADEMY INC.</strong>
          <small>SafePick App • Local Pickup Terminal</small>
        </div>
        <StatusPill text={schoolOffline ? "OFFLINE / LOCAL" : "ONLINE"} tone={schoolOffline ? "warning" : "success"} />
      </div>

      <div className="tablet-screen">
        {!loggedIn ? (
          <HardwareRoleLogin
            role="personnel"
            error={loginError}
            onLogin={(username, password) => {
              const result = validateLogin("personnel", username, password)
              if (!result?.ok) {
                setLoginError(result?.error || "Unable to log in.")
                return
              }
              setLoginError("")
              setLoggedIn(true)
              setScreen("station")
            }}
          />
        ) : (
          <>
            <div className="station-session-bar">
              <span>Signed in as <strong>{DEMO_ACCOUNTS.personnel.name}</strong></span>
              <button type="button" onClick={() => { setLoggedIn(false); setScreen("station"); setSelectedStudentId(null) }}>LOG OUT</button>
            </div>

            {syncRestored && (
              <div className="hardware-sync-restored compact-sync">
                <strong>✓ INTERNET RESTORED — SYNC COMPLETE</strong>
                <span>Original pickup time remains {lastRecord.time}.</span>
              </div>
            )}

            {screen === "station" && (
              <LocalPickupStation
                schoolOffline={schoolOffline}
                onDigital={() => scanCredential("digital")}
                onPrinted={() => scanCredential("printed")}
                onInvalid={() => setScreen("scan-invalid")}
              />
            )}

            {screen === "scan-invalid" && (
              <InvalidCredential
                onBack={() => setScreen("station")}
                onScanAgain={() => setScreen("station")}
                onManualDone={() => setScreen("station")}
              />
            )}

            {screen === "scan-valid" && scannedFetcher && (
              <ValidScan
                fetcher={scannedFetcher}
                students={authorizedStudents}
                credentialType={credentialType}
                pickupChannel="station"
                onSelect={chooseScannedStudent}
                onBack={() => setScreen("station")}
              />
            )}

            {screen === "verification" && selectedStudent && scannedFetcher && (
              <FetcherVerification
                fetcher={scannedFetcher}
                student={selectedStudent}
                credentialType={credentialType}
                pickupChannel="station"
                onConfirm={() => setScreen("release")}
                onBack={() => setScreen("scan-valid")}
              />
            )}

            {screen === "release" && selectedStudent && scannedFetcher && (
              <ReleaseConfirmation
                student={selectedStudent}
                fetcher={scannedFetcher}
                credentialType={credentialType}
                pickupChannel="station"
                schoolOffline={schoolOffline}
                onBack={() => setScreen("verification")}
                onConfirm={completePickup}
              />
            )}

            {screen === "success" && lastRecord && (
              <PickupSuccess
                record={lastRecord}
                onBack={() => setScreen("station")}
                onRecord={() => setScreen("record")}
              />
            )}

            {screen === "record" && lastRecord && (
              <PickupRecordScreen record={lastRecord} onBack={() => setScreen("success")} />
            )}
          </>
        )}
      </div>
    </div>
  )
}

function HardwareRoleLogin({ role, error, onLogin }) {
  const account = DEMO_ACCOUNTS[role]
  const [username, setUsername] = useState(account.email)
  const [password, setPassword] = useState(account.password)
  const [showPassword, setShowPassword] = useState(false)

  return (
    <div className="station-login-screen">
      <div className="station-login-brand">
        <div className="presentation-logo">S</div>
        <div>
          <span className="eyebrow">SAFEPICK SCHOOL TERMINAL</span>
          <h2>{ROLE_NAMES[role]} Login</h2>
          <p>Authorized school account required</p>
        </div>
      </div>

      <form
        className="station-login-form"
        onSubmit={(event) => { event.preventDefault(); onLogin(username, password) }}
      >
        <label>
          Email / Username
          <input value={username} onChange={(event) => setUsername(event.target.value)} />
        </label>
        <label>
          Password
          <div className="password-field station-password-field">
            <input type={showPassword ? "text" : "password"} value={password} onChange={(event) => setPassword(event.target.value)} />
            <button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? "HIDE" : "SHOW"}</button>
          </div>
        </label>
        {error && <div className="form-error">{error}</div>}
        <button type="submit" className="hardware-login-button">LOGIN</button>
      </form>

      <div className="station-demo-credentials">Demo: {account.email} / {account.password}</div>
    </div>
  )
}

/* =========================================================
   PERSONNEL APP
========================================================= */

function PersonnelApp({
  students,
  fetchers,
  pickupRecords,
  markFetcherArrived,
  confirmPickup,
  onLogout,
}) {
  const [screen, setScreen] = useState("home")
  const [selectedStudentId, setSelectedStudentId] = useState(null)
  const [lastRecordId, setLastRecordId] = useState(null)

  const scannedFetcher =
    fetchers.find((fetcher) => fetcher.id === "fet-001") || fetchers[0]

  const selectedStudent =
    students.find((student) => student.id === selectedStudentId)

  const authorizedStudents = scannedFetcher
    ? students.filter((student) => scannedFetcher.studentIds.includes(student.id))
    : []

  const lastRecord =
    pickupRecords.find((record) => record.id === lastRecordId)

  const chooseScannedStudent = (studentId) => {
    setSelectedStudentId(studentId)
    markFetcherArrived(studentId)
    setScreen("verification")
  }

  const completePickup = () => {
    if (!selectedStudent) return

    const record = confirmPickup({
      studentId: selectedStudent.id,
      fetcherId: scannedFetcher.id,
      fetcherName: scannedFetcher.name,
      relationship: scannedFetcher.relationship,
      verifiedBy: DEMO_ACCOUNTS.personnel.name,
      pickupMode: "Phone-to-Phone",
      credentialType: "digital",
      trackingEligible: true,
      offlineMode: false,
    })

    setLastRecordId(record.id)
    setScreen("success")
  }

  return (
    <RoleLayout
      bottomNav={
        <BottomNav
          items={[
            { key: "home", label: "HOME", symbol: "⌂" },
            { key: "dashboard", label: "PICKUP", symbol: "▦" },
            { key: "settings", label: "SETTINGS", symbol: "⚙" },
          ]}
          active={
            ["home", "dashboard", "settings"].includes(screen)
              ? screen
              : ""
          }
          onChange={setScreen}
        />
      }
    >
      {screen === "home" && (
        <PersonnelHome
          onPhoneScan={() => setScreen("scanner")}
          onDashboard={() => setScreen("dashboard")}
        />
      )}

      {screen === "scanner" && (
        <QrScanner
          title="Scan QR"
          subtitle="Scan the fetcher's SafePick QR credential"
          onBack={() => setScreen("home")}
          onDigital={() => {
            if (!scannedFetcher || scannedFetcher.accountStatus !== "Active" || authorizedStudents.length === 0) {
              setScreen("scan-invalid")
            } else {
              setScreen("scan-valid")
            }
          }}
          onInvalid={() => setScreen("scan-invalid")}
          digitalLabel="SCAN QR"
        />
      )}

      {screen === "scan-invalid" && (
        <InvalidCredential
          onBack={() => setScreen("scanner")}
          onScanAgain={() => setScreen("scanner")}
          onManualDone={() => setScreen("home")}
        />
      )}

      {screen === "scan-valid" && (
        <ValidScan
          fetcher={scannedFetcher}
          students={authorizedStudents}
          credentialType="digital"
          pickupChannel="phone"
          onSelect={chooseScannedStudent}
          onBack={() => setScreen("scanner")}
        />
      )}

      {screen === "verification" && selectedStudent && (
        <FetcherVerification
          fetcher={scannedFetcher}
          student={selectedStudent}
          credentialType="digital"
          pickupChannel="phone"
          onConfirm={() => setScreen("release")}
          onBack={() => setScreen("scan-valid")}
        />
      )}

      {screen === "release" && selectedStudent && (
        <ReleaseConfirmation
          student={selectedStudent}
          fetcher={scannedFetcher}
          credentialType="digital"
          pickupChannel="phone"
          schoolOffline={false}
          onBack={() => setScreen("verification")}
          onConfirm={completePickup}
        />
      )}

      {screen === "success" && lastRecord && (
        <PickupSuccess
          record={lastRecord}
          onBack={() => setScreen("home")}
          onRecord={() => setScreen("record")}
        />
      )}

      {screen === "record" && lastRecord && (
        <PickupRecordScreen
          record={lastRecord}
          onBack={() => setScreen("success")}
        />
      )}

      {screen === "dashboard" && (
        <PickupDashboard
          students={students}
          schoolOffline={false}
        />
      )}

      {screen === "settings" && (
        <SettingsScreen
          role="Teacher / School Personnel"
          onLogout={onLogout}
        />
      )}
    </RoleLayout>
  )
}

function PersonnelHome({
  onPhoneScan,
  onDashboard,
}) {
  return (
    <div className="mobile-page">
      <AppHeader
        title="Student Pickup"
        subtitle="Ms. Liza Dela Cruz • Teacher / School Personnel"
      />

      <div className="pickup-mode-grid single-mode-card">
        <button
          type="button"
          className="pickup-mode-card phone-mode"
          onClick={onPhoneScan}
        >
          <span className="mode-icon">◫</span>

          <div>
            <small>PICKUP VERIFICATION</small>
            <strong>Scan QR</strong>
            <p>
              Scan the fetcher's SafePick QR, verify the registered
              information, and confirm the student release.
            </p>
          </div>

          <b>→</b>
        </button>
      </div>

      <button
        type="button"
        className="dashboard-home-button"
        onClick={onDashboard}
      >
        OPEN PICKUP DASHBOARD
      </button>

      <div className="system-status-card">
        <SystemRow
          label="SafePick App"
          value="ONLINE"
          tone="success"
        />

        <SystemRow
          label="QR Scanner"
          value="READY"
          tone="success"
        />

        <SystemRow
          label="Parent Notification"
          value="READY"
          tone="success"
        />
      </div>
    </div>
  )
}

function QrScanner({
  title,
  subtitle,
  onBack,
  onDigital,
  onPrinted,
  onInvalid,
  digitalLabel = "SCAN DIGITAL APP QR",
}) {
  return (
    <div className="mobile-page scanner-page">
      <SubPageHeader
        title={title}
        subtitle={subtitle}
        onBack={onBack}
      />

      <div className="mobile-scanner">
        <div className="scanner-corner top-left" />
        <div className="scanner-corner top-right" />
        <div className="scanner-corner bottom-left" />
        <div className="scanner-corner bottom-right" />

        <FakeQr />

        <div className="moving-scan-line" />
      </div>

      <p className="scanner-instruction">
        Position the fetcher's SafePick QR credential
        inside the frame.
      </p>

      <div className="prototype-controls">
        <span>
          FINAL PROTOTYPE • SIMULATE QR SCAN
        </span>

        {onDigital && (
          <button
            type="button"
            className="mobile-primary-button"
            onClick={onDigital}
          >
            {digitalLabel}
          </button>
        )}

        {onPrinted && (
          <button
            type="button"
            className="mobile-secondary-button"
            onClick={onPrinted}
          >
            SCAN SCHOOL-PRINTED QR
          </button>
        )}

        {onInvalid && (
          <button
            type="button"
            className="mobile-danger-button"
            onClick={onInvalid}
          >
            SIMULATE INVALID QR
          </button>
        )}
      </div>
    </div>
  )
}

function LocalPickupStation({
  schoolOffline,
  onBack,
  onDigital,
  onPrinted,
  onInvalid,
}) {
  return (
    <div className="mobile-page local-station-page">
      <SubPageHeader
        title="Local Pickup Station"
        subtitle="School-owned hardware simulator"
        onBack={onBack}
      />

      <div className="station-screen">
        <div className="station-brand-row">
          <div className="station-logo">
            SP
          </div>

          <div>
            <strong>
              ABRAHAM'S FAITH ACADEMY
            </strong>
            <span>
              SAFEPICK APP LOCAL TERMINAL
            </span>
          </div>
        </div>

        <div className="station-status-grid">
          <SystemRow
            label="QR Scanner"
            value="READY"
            tone="success"
          />
          <SystemRow
            label="Local Database"
            value="CONNECTED"
            tone="success"
          />
          <SystemRow
            label="Cellular SMS"
            value="READY"
            tone="success"
          />
          <SystemRow
            label="Cloud"
            value={
              schoolOffline
                ? "OFFLINE"
                : "CONNECTED"
            }
            tone={
              schoolOffline
                ? "danger"
                : "success"
            }
          />
        </div>

        <div className="station-scan-zone">
          <FakeQr />
          <span>
            PRESENT QR TO SCANNER
          </span>
        </div>
      </div>

      <div className="prototype-controls">
        <span>
          SIMULATE HARDWARE INPUT
        </span>

        <button
          type="button"
          className="mobile-primary-button"
          onClick={onPrinted}
        >
          SCAN SCHOOL-PRINTED QR
        </button>

        <button
          type="button"
          className="mobile-secondary-button"
          onClick={onDigital}
        >
          SCAN DIGITAL PHONE QR
        </button>

        <button
          type="button"
          className="mobile-danger-button"
          onClick={onInvalid}
        >
          SIMULATE INVALID QR
        </button>

      </div>

      <div className="safe-info gold-info">
        {schoolOffline
          ? "Offline pickup records are saved locally. SMS is sent through cellular service, while the app/cloud notification is queued until internet returns."
          : "The local station is online and synchronized with the SafePick App. It can still continue locally if internet service is interrupted."}
      </div>
    </div>
  )
}

function InvalidCredential({
  onBack,
  onScanAgain,
  onManualDone,
}) {
  const [showManualFallback, setShowManualFallback] = useState(false)

  return (
    <div className="mobile-page">
      <SubPageHeader
        title="Invalid QR"
        subtitle="Credential validation failed"
        onBack={onBack}
      />

      <div className="invalid-qr-state">
        <div className="invalid-qr-icon">✕</div>
        <span className="eyebrow">INVALID CREDENTIAL</span>
        <h3>QR cannot be verified</h3>
        <p>
          The credential may be unregistered, revoked, expired, or unreadable.
          Try scanning the credential again. If the fetcher has no valid SafePick
          credential, continue using the school's existing manual pickup procedure.
        </p>

        <button
          type="button"
          className="mobile-primary-button"
          onClick={onScanAgain}
        >
          TRY AGAIN
        </button>

        <button
          type="button"
          className="mobile-secondary-button"
          onClick={() => setShowManualFallback(true)}
        >
          NO VALID CREDENTIAL
        </button>
      </div>

      {showManualFallback && (
        <div className="manual-fallback-overlay" role="dialog" aria-modal="true">
          <div className="manual-fallback-modal">
            <div className="manual-fallback-icon">!</div>
            <span className="eyebrow">OUTSIDE SAFEPICK</span>
            <h3>Proceed to Manual Pickup</h3>
            <p>
              The fetcher has no valid SafePick credential. Continue with the
              school's existing manual pickup and verification procedure.
              SafePick will not perform or record the manual verification steps.
            </p>
            <button
              type="button"
              className="mobile-primary-button"
              onClick={onManualDone}
            >
              DONE
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function ValidScan({
  fetcher,
  students,
  credentialType,
  pickupChannel,
  onSelect,
  onBack,
}) {
  const credentialLabel =
    credentialType === "printed"
      ? "SCHOOL-PRINTED QR"
      : "DIGITAL APP QR"

  return (
    <div className="mobile-page">
      <SubPageHeader
        title="QR Scan Successful"
        subtitle={
          pickupChannel === "station"
            ? "Verified through Local Pickup Station"
            : "Verified through SafePick App"
        }
        onBack={onBack}
      />

      <div className="success-strip">
        ✓ VALID {credentialLabel}
      </div>

      <div className="fetcher-profile-card">
        <Avatar
          initials={getInitials(
            fetcher.name
          )}
          tone="blue"
          large
        />

        <h3>
          {fetcher.name}
        </h3>

        <p>
          {fetcher.relationship}
        </p>

        <div className="dual-status">
          <StatusPill
            text="REGISTERED"
            tone="success"
          />

          <StatusPill
            text="AUTHORIZED"
            tone="success"
          />
        </div>

        <small>
          Credential {fetcher.credential}
        </small>
      </div>

      <div className="credential-capability-card">
        <DataRow
          label="Credential"
          value={credentialLabel}
        />

        <DataRow
          label="Pickup Channel"
          value={
            pickupChannel === "station"
              ? "Local Pickup Station"
              : "SafePick App"
          }
        />

        <DataRow
          label="Post-pickup GPS"
          value={
            credentialType === "digital"
              ? "Available"
              : "Not Available"
          }
        />
      </div>

      <div className="section-title-row">
        <div>
          <span className="eyebrow">
            AUTHORIZED STUDENTS
          </span>

          <h3>
            Select student
          </h3>
        </div>
      </div>

      <div className="stack-list">
        {students.map((student) => (
          <button
            type="button"
            className="student-select-card"
            key={student.id}
            onClick={() =>
              onSelect(student.id)
            }
          >
            <Avatar
              initials={getInitials(
                student.name
              )}
              tone="soft"
            />

            <div>
              <strong>
                {student.name}
              </strong>

              <span>
                {student.grade} •{" "}
                {student.section}
              </span>
            </div>

            <b>
              →
            </b>
          </button>
        ))}
      </div>
    </div>
  )
}

function FetcherVerification({
  fetcher,
  student,
  credentialType,
  pickupChannel,
  onConfirm,
  onBack,
}) {
  return (
    <div className="mobile-page">
      <SubPageHeader
        title="Verify Fetcher"
        subtitle="Teacher decision required"
        onBack={onBack}
      />

      <div className="verification-photo-card">
        <Avatar
          initials={getInitials(
            fetcher.name
          )}
          tone="blue"
          xlarge
        />

        <h3>
          {fetcher.name}
        </h3>

        <p>
          {fetcher.relationship}
        </p>

        <StatusPill
          text="AUTHORIZED"
          tone="success"
        />
      </div>

      <div className="linked-student-box">
        <span>
          PICKING UP
        </span>

        <strong>
          {student.name}
        </strong>

        <small>
          {student.grade} •{" "}
          {student.section}
        </small>
      </div>

      <div className="verification-meta">
        <DataRow
          label="Credential"
          value={
            credentialType === "printed"
              ? "School-Printed QR"
              : "Digital App QR"
          }
        />

        <DataRow
          label="Channel"
          value={
            pickupChannel === "station"
              ? "Local Pickup Station"
              : "SafePick App"
          }
        />
      </div>

      <div className="important-warning">
        <strong>
          Visual verification required
        </strong>

        <p>
          Compare the person presenting the
          credential with the registered
          photograph and information. The QR
          credential alone is not final proof of
          identity.
        </p>
      </div>

      <div className="button-stack">
        <button
          type="button"
          className="mobile-success-button"
          onClick={onConfirm}
        >
          ✓ CONFIRM FETCHER
        </button>
      </div>
    </div>
  )
}

function RejectedVerification({
  onScanner,
  onDashboard,
}) {
  return (
    <CenteredState
      icon="!"
      tone="warning"
      eyebrow="VERIFICATION NOT CONFIRMED"
      title="Do not release through SafePick"
      description="Follow the school's established authorization procedure. Contact the parent, guardian, or school administration when necessary."
      customContent={
        <div className="safe-actions">
          <span>
            Contact Parent / Guardian
          </span>

          <span>
            Contact School Administration
          </span>

          <span>
            Review Student Record
          </span>
        </div>
      }
      customButtons={
        <>
          <button
            type="button"
            className="mobile-primary-button"
            onClick={onScanner}
          >
            RETURN TO SCANNER
          </button>

          <button
            type="button"
            className="mobile-secondary-button"
            onClick={onDashboard}
          >
            OPEN STUDENT RECORDS
          </button>
        </>
      }
    />
  )
}

function ReleaseConfirmation({
  student,
  fetcher,
  credentialType,
  pickupChannel,
  schoolOffline,
  onBack,
  onConfirm,
}) {
  const trackingAvailable =
    credentialType === "digital"

  return (
    <div className="mobile-page">
      <SubPageHeader
        title="Student Release"
        subtitle="Final teacher confirmation"
        onBack={onBack}
      />

      <div className="release-chain">
        <PersonSummary
          title="STUDENT"
          name={student.name}
          subtitle={`${student.grade} • ${student.section}`}
          initials={getInitials(
            student.name
          )}
        />

        <div className="release-chain-arrow">
          ↓
        </div>

        <PersonSummary
          title="VERIFIED FETCHER"
          name={fetcher.name}
          subtitle={fetcher.relationship}
          initials={getInitials(
            fetcher.name
          )}
        />
      </div>

      <div className="verification-meta">
        <DataRow
          label="Pickup Channel"
          value={
            pickupChannel === "station"
              ? "Local Pickup Station"
              : "SafePick App"
          }
        />

        <DataRow
          label="Credential"
          value={
            credentialType === "printed"
              ? "School-Printed QR"
              : "Digital App QR"
          }
        />

        <DataRow
          label="Internet"
          value={
            schoolOffline
              ? "Offline"
              : "Online"
          }
        />

        <DataRow
          label="After Release"
          value={
            trackingAvailable
              ? "Start GPS Trip Tracking"
              : "Record Pickup Only"
          }
        />
      </div>

      {schoolOffline && (
        <div className="mobile-offline-banner">
          <strong>
            OFFLINE CONFIRMATION
          </strong>

          <p>
            The exact pickup time will be saved
            locally. SMS fallback will be sent
            using cellular service, and the app
            update will sync when internet returns.
          </p>
        </div>
      )}

      <div className="important-warning">
        <strong>
          Confirm student release?
        </strong>

        <p>
          Confirm only after the student has
          been physically handed over to the
          verified fetcher.
        </p>
      </div>

      <div className="button-stack">
        <button
          type="button"
          className="mobile-success-button"
          onClick={onConfirm}
        >
          CONFIRM STUDENT RELEASE
        </button>
      </div>
    </div>
  )
}

function PickupSuccess({
  record,
  onBack,
  onRecord,
}) {
  return (
    <div className="mobile-page">
      <SubPageHeader
        title="Pickup Confirmed"
        subtitle="Transaction Complete"
        onBack={onBack}
      />

      <div className="centered-state-card success">
        <div className="centered-state-icon">✓</div>
        <span className="eyebrow">STUDENT RELEASE RECORDED</span>
        <h2>{record.studentName} has been marked as Picked Up.</h2>
      </div>

      <div className="pickup-summary">
        <DataRow label="Fetcher" value={record.fetcherName} />
        <DataRow label="Pickup Time" value={record.time} />
        <DataRow label="Pickup Date" value={record.date} />
        <DataRow
          label="Pickup Mode"
          value={record.pickupMode || "SafePick App"}
        />
        <DataRow label="Record" value={record.id} />
        <DataRow
          label="Cloud Sync"
          value={record.syncStatus || "Synced"}
        />
        <DataRow
          label="App Notification"
          value={record.notificationStatus || "Sent"}
        />
        <DataRow
          label="SMS"
          value={record.smsStatus || "Standby"}
        />
      </div>

      <div className="completion-checks">
        <span>✓ Exact pickup date and time saved</span>
        <span>✓ Student status updated</span>

        {record.offlineAtPickup && record.syncStatus !== "Synced" ? (
          <>
            <span>✓ Local transaction stored</span>
            <span>✓ SMS fallback sent</span>
            <span>⟳ App notification queued until internet returns</span>
          </>
        ) : (
          <span>✓ Parent app notification sent</span>
        )}

        {record.trackingEligible && (
          <span>✓ Post-pickup trip tracking available to the parent/guardian</span>
        )}
      </div>

      <button
        type="button"
        className="mobile-primary-button"
        onClick={onRecord}
      >
        VIEW PICKUP RECORD
      </button>
    </div>
  )
}

function TripTrackingScreen({
  record,
  homeLocation,
  onBack,
}) {
  const progress =
    Math.min(
      100,
      Math.max(
        0,
        record.trackingProgress || 0
      )
    )

  const routePoints = getRoutePoints(homeLocation)
  const point = getRoutePoint(progress, routePoints)
  const homePoint = routePoints[routePoints.length - 1]
  const routePointString = routePoints.map(([x, y]) => `${x},${y}`).join(" ")

  const arrived =
    record.trackingStatus ===
    "Arrived Home"

  return (
    <div className="mobile-page">
      <SubPageHeader
        title={
          arrived
            ? "Pickup Trip History"
            : "Live Trip Tracking"
        }
        subtitle={`${record.studentName} • ${record.fetcherName}`}
        onBack={onBack}
      />

      <div className="tracking-status-card">
        <div>
          <span className="eyebrow">
            POST-PICKUP MONITORING
          </span>

          <h3>
            {arrived
              ? "Arrived at Registered Home"
              : "On the way home"}
          </h3>
        </div>

        <StatusPill
          text={
            arrived
              ? "ARRIVED"
              : "LIVE"
          }
          tone={
            arrived
              ? "success"
              : "blue"
          }
        />
      </div>

      <div className="tracking-map-card">
        <svg
          className="tracking-map-svg"
          viewBox="0 0 360 250"
          role="img"
          aria-label="Simulated route from Abraham's Faith Academy to registered home"
        >
          <rect
            x="0"
            y="0"
            width="360"
            height="250"
            rx="18"
            className="map-bg"
          />

          <g className="map-blocks">
            <rect x="24" y="25" width="82" height="42" rx="8" />
            <rect x="132" y="18" width="62" height="58" rx="8" />
            <rect x="224" y="24" width="104" height="44" rx="8" />
            <rect x="25" y="102" width="58" height="58" rx="8" />
            <rect x="108" y="98" width="84" height="48" rx="8" />
            <rect x="234" y="102" width="86" height="60" rx="8" />
            <rect x="28" y="188" width="96" height="40" rx="8" />
            <rect x="154" y="181" width="72" height="48" rx="8" />
            <rect x="255" y="190" width="74" height="38" rx="8" />
          </g>

          <g className="map-roads">
            <path d="M0 84 H360" />
            <path d="M92 0 V250" />
            <path d="M210 0 V250" />
            <path d="M0 174 H360" />
          </g>

          <polyline
            className="route-shadow"
            points={routePointString}
          />

          <polyline
            className="route-line"
            points={routePointString}
          />

          <g transform="translate(35 118)">
            <circle
              cx="0"
              cy="0"
              r="13"
              className="school-pin"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              className="pin-text"
            >
              S
            </text>
          </g>

          <g transform={`translate(${homePoint[0]} ${homePoint[1]})`}>
            <circle
              cx="0"
              cy="0"
              r="14"
              className="home-pin"
            />
            <text
              x="0"
              y="4"
              textAnchor="middle"
              className="pin-text"
            >
              H
            </text>
          </g>

          <g
            transform={`translate(${point.x} ${point.y})`}
          >
            <circle
              cx="0"
              cy="0"
              r="12"
              className="moving-marker-ring"
            />
            <circle
              cx="0"
              cy="0"
              r="7"
              className="moving-marker"
            />
          </g>

          <text
            x="18"
            y="112"
            className="map-label"
          >
            Abraham's Faith Academy
          </text>

          <text
            x={Math.max(210, homePoint[0] - 70)}
            y={Math.min(238, homePoint[1] + 28)}
            className="map-label"
          >
            Registered Home
          </text>
        </svg>

        <div className="tracking-progress">
          <div className="tracking-progress-head">
            <span>
              Trip progress
            </span>

            <strong>
              {progress}%
            </strong>
          </div>

          <div className="tracking-progress-bar">
            <span
              style={{
                width: `${progress}%`,
              }}
            />
          </div>
        </div>
      </div>

      <div className="tracking-detail-grid">
        <div>
          <span>
            PICKUP TIME
          </span>
          <strong>
            {record.time}
          </strong>
        </div>

        <div>
          <span>
            DATE
          </span>
          <strong>
            {record.date}
          </strong>
        </div>

        <div>
          <span>
            FETCHER
          </span>
          <strong>
            {record.fetcherName}
          </strong>
        </div>

        <div>
          <span>
            ETA
          </span>
          <strong>
            {arrived
              ? "Arrived"
              : `${record.homeEtaMinutes || 1} min`}
          </strong>
        </div>
      </div>

      <div className="detail-card compact-destination-card">
        <DataRow label="Destination" value={homeLocation?.label || "Registered Home"} />
        <DataRow label="Saved Location" value={homeLocation?.address || "Parent-selected home pin"} />
      </div>

      <div className="safe-info gold-info">
        Prototype simulation: after the school confirms release, the authorized fetcher's registered phone becomes the GPS source for the active trip. Only the parent/guardian can open this live map. Tracking stops at the parent-selected registered home/destination. A real implementation requires fetcher location permission and active GPS/data.
      </div>


    </div>
  )
}

function PickupDashboard({
  students,
  schoolOffline,
  onStudent,
}) {
  const sectionStudents =
    students.filter(
      (student) =>
        student.section ===
        "St. Luke"
    )

  const waiting =
    sectionStudents.filter(
      (student) =>
        student.status ===
        "Waiting for Pickup"
    ).length

  const arrived =
    sectionStudents.filter(
      (student) =>
        student.status ===
        "Fetcher Arrived"
    ).length

  const picked =
    sectionStudents.filter(
      (student) =>
        student.status ===
        "Picked Up"
    ).length

  return (
    <div className="mobile-page">
      <AppHeader
        title="Pickup Dashboard"
        subtitle={
          schoolOffline
            ? "Offline / Local Mode"
            : "Live Monitoring"
        }
      />

      <label className="mobile-select-label">
        Section

        <select defaultValue="st-luke">
          <option value="st-luke">
            Grade 2 – St. Luke
          </option>

          <option value="st-matthew">
            Grade 3 – St. Matthew
          </option>
        </select>
      </label>

      <div className="mini-stats">
        <MiniStat
          number={waiting}
          label="Waiting"
          tone="warning"
        />

        <MiniStat
          number={arrived}
          label="Arrived"
          tone="blue"
        />

        <MiniStat
          number={picked}
          label="Picked Up"
          tone="success"
        />
      </div>

      <div className="student-status-list">
        {sectionStudents.map((student) => {
          const row = (
            <>
              <Avatar
                initials={getInitials(student.name)}
                tone="soft"
              />

              <div>
                <strong>{student.name}</strong>
                <span>
                  {student.grade} • {student.section}
                </span>
              </div>

              <StatusPill
                text={student.status}
                tone={statusTone(student.status)}
              />
            </>
          )

          return onStudent ? (
            <button
              type="button"
              className="status-student-row"
              key={student.id}
              onClick={() => onStudent(student)}
            >
              {row}
            </button>
          ) : (
            <div
              className="status-student-row static"
              key={student.id}
            >
              {row}
            </div>
          )
        })}
      </div>
    </div>
  )
}

function PickupRecordScreen({
  record,
  onBack,
}) {
  return (
    <div className="mobile-page">
      <SubPageHeader
        title="Pickup Record"
        subtitle={record.id}
        onBack={onBack}
      />

      <div className="record-card">
        <StatusPill
          text="COMPLETED"
          tone="success"
        />

        <DataRow
          label="Student"
          value={
            record.studentName
          }
        />

        <DataRow
          label="Fetcher"
          value={
            record.fetcherName
          }
        />

        <DataRow
          label="Relationship"
          value={
            record.relationship
          }
        />

        <DataRow
          label="Date"
          value={record.date}
        />

        <DataRow
          label="Pickup Time"
          value={record.time}
        />

        <DataRow
          label="Verified By"
          value={
            record.verifiedBy
          }
        />

        <DataRow
          label="Pickup Channel"
          value={
            record.pickupMode ||
            "SafePick"
          }
        />

        <DataRow
          label="Credential"
          value={
            record.credentialType === "printed"
              ? "School-Printed QR"
              : record.credentialType === "digital"
              ? "Digital App QR"
              : "Other"
          }
        />

        <DataRow
          label="Cloud Sync"
          value={
            record.syncStatus ||
            "Synced"
          }
        />

        <DataRow
          label="App Notification"
          value={
            record.notificationStatus ||
            "Sent"
          }
        />

        <DataRow
          label="SMS"
          value={
            record.smsStatus ||
            "Standby"
          }
        />

        <DataRow
          label="Trip Tracking"
          value={
            record.trackingEligible
              ? record.trackingStatus
              : "Not Available"
          }
        />
      </div>

    </div>
  )
}

/* =========================================================
   ADMIN APP
========================================================= */

function AdminApp({
  students,
  fetchers,
  fetcherRequests,
  pickupRecords,
  schoolNotifications,
  approveFetcherRequest,
  rejectFetcherRequest,
  setFetcherAccountStatus,
  onLogout,
}) {
  const [screen, setScreen] = useState("dashboard")
  const [selectedRecordId, setSelectedRecordId] = useState(null)
  const selectedRecord = pickupRecords.find((record) => record.id === selectedRecordId)
  const pendingRequests = fetcherRequests.filter((request) => request.status === "Pending")

  return (
    <RoleLayout
      bottomNav={
        <BottomNav
          items={[
            { key: "dashboard", label: "HOME", symbol: "⌂" },
            { key: "requests", label: "REQUESTS", symbol: "●" },
            { key: "records", label: "RECORDS", symbol: "▦" },
            { key: "settings", label: "SETTINGS", symbol: "⚙" },
          ]}
          active={["dashboard", "requests", "records", "settings"].includes(screen) ? screen : ""}
          onChange={setScreen}
        />
      }
    >
      {screen === "dashboard" && (
        <div className="mobile-page">
          <AppHeader title="School Administration" subtitle="Ms. Ana Cruz • Administrator" />

          <div className="admin-stats">
            <MiniStat number={students.length} label="Students" tone="blue" />
            <MiniStat number={fetchers.length} label="Fetchers" tone="success" />
            <MiniStat number={pendingRequests.length} label="Pending" tone="warning" />
          </div>

          <div className="admin-module-list">
            <AdminModule
              title="User Accounts"
              description="Manage authorized fetcher account status and login access"
              onClick={() => setScreen("accounts")}
            />
            <AdminModule
              title="Students & Sections"
              description="Student records and class assignments"
              onClick={() => setScreen("students")}
            />
            <AdminModule
              title="Fetcher Requests"
              description={`${pendingRequests.length} pending request(s)`}
              onClick={() => setScreen("requests")}
            />
            <AdminModule
              title="Pickup Records"
              description={`${pickupRecords.length} recorded transaction(s)`}
              onClick={() => setScreen("records")}
            />
            <AdminModule
              title="School QR Credentials"
              description="Issue and print official pickup QR passes"
              onClick={() => setScreen("credentials")}
            />
            <AdminModule
              title="School Notifications"
              description={`${schoolNotifications.length} authorization / request update(s)`}
              onClick={() => setScreen("notifications")}
            />
          </div>
        </div>
      )}

      {screen === "accounts" && (
        <AdminAccounts
          fetchers={fetchers}
          students={students}
          setFetcherAccountStatus={setFetcherAccountStatus}
          onBack={() => setScreen("dashboard")}
        />
      )}

      {screen === "students" && (
        <AdminStudents students={students} onBack={() => setScreen("dashboard")} />
      )}

      {screen === "requests" && (
        <AdminFetcherRequests
          requests={fetcherRequests}
          students={students}
          onApprove={approveFetcherRequest}
          onReject={rejectFetcherRequest}
          onBack={() => setScreen("dashboard")}
        />
      )}

      {screen === "records" && (
        <AdminRecords
          records={pickupRecords}
          onOpen={(record) => {
            setSelectedRecordId(record.id)
            setScreen("record-detail")
          }}
          onBack={() => setScreen("dashboard")}
        />
      )}

      {screen === "record-detail" && selectedRecord && (
        <PickupRecordScreen record={selectedRecord} onBack={() => setScreen("records")} />
      )}

      {screen === "credentials" && (
        <AdminCredentialCenter fetchers={fetchers} students={students} onBack={() => setScreen("dashboard")} />
      )}

      {screen === "notifications" && (
        <div className="mobile-page">
          <SubPageHeader title="School Notifications" subtitle="Fetcher authorization activity" onBack={() => setScreen("dashboard")} />
          <NotificationList notifications={schoolNotifications} />
        </div>
      )}

      {screen === "settings" && <SettingsScreen role="School Administrator" onLogout={onLogout} />}
    </RoleLayout>
  )
}

function AdminAccounts({ fetchers, students, setFetcherAccountStatus, onBack }) {
  return (
    <div className="mobile-page">
      <SubPageHeader title="User Accounts" subtitle="Authorized Fetcher Accounts" onBack={onBack} />
      <div className="safe-info gold-info">Only the school administrator can disable an entire fetcher account. Parent/guardian revocation affects only that parent's child authorization.</div>
      <div className="stack-list">
        {fetchers.map((fetcher) => {
          const studentNames = fetcher.studentIds
            .map((id) => students.find((student) => student.id === id)?.name)
            .filter(Boolean)
            .join(", ")
          return (
            <div className="admin-request-card" key={fetcher.id}>
              <div className="request-person">
                <Avatar initials={getInitials(fetcher.name)} tone="soft" />
                <div>
                  <strong>{fetcher.name}</strong>
                  <span>{fetcher.username}</span>
                </div>
                <StatusPill text={fetcher.accountStatus.toUpperCase()} tone={fetcher.accountStatus === "Active" ? "success" : "danger"} />
              </div>
              <DataRow label="Active Student(s)" value={studentNames || "None"} />
              <DataRow label="Credential" value={fetcher.credential} />
              <button
                type="button"
                className={fetcher.accountStatus === "Active" ? "mobile-danger-button" : "mobile-success-button"}
                onClick={() => {
                  const next = fetcher.accountStatus === "Active" ? "Disabled" : "Active"
                  const ok = window.confirm(`${next === "Disabled" ? "Disable" : "Reactivate"} ${fetcher.name}'s entire SafePick account?`)
                  if (ok) setFetcherAccountStatus(fetcher.id, next)
                }}
              >
                {fetcher.accountStatus === "Active" ? "DISABLE ENTIRE ACCOUNT" : "REACTIVATE ACCOUNT"}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AdminStudents({ students, onBack }) {
  return (
    <div className="mobile-page">
      <SubPageHeader title="Students & Sections" subtitle="School student records" onBack={onBack} />
      <div className="stack-list">
        {students.map((student) => (
          <div className="admin-request-card" key={student.id}>
            <div className="request-person">
              <Avatar initials={getInitials(student.name)} tone="soft" />
              <div>
                <strong>{student.name}</strong>
                <span>{student.grade} • {student.section}</span>
              </div>
              <StatusPill text={student.status.toUpperCase()} tone={statusTone(student.status)} />
            </div>
            <DataRow label="Student No." value={student.studentNumber} />
          </div>
        ))}
      </div>
    </div>
  )
}

function AdminFetcherRequests({
  requests,
  students,
  onApprove,
  onReject,
  onBack,
}) {
  const [createdAccount, setCreatedAccount] = useState(null)

  return (
    <div className="mobile-page">
      <SubPageHeader title="Fetcher Requests" subtitle="Administrator Approval" onBack={onBack} />

      <div className="stack-list">
        {requests.length === 0 && <EmptyState text="No fetcher requests." />}

        {requests.map((request) => {
          const student = students.find((item) => item.id === request.studentId)
          return (
            <div className="admin-request-card" key={request.id}>
              <div className="request-person">
                <Avatar initials={getInitials(request.name)} tone="soft" />
                <div>
                  <strong>{request.name}</strong>
                  <span>{request.relationship}</span>
                </div>
                <StatusPill
                  text={request.status}
                  tone={request.status === "Approved" ? "success" : request.status === "Rejected" ? "danger" : "warning"}
                />
              </div>

              <DataRow label="Student" value={student?.name || "Unknown"} />
              <DataRow label="Requested By" value={request.requestedBy} />
              <DataRow label="Contact" value={request.contact} />

              {request.status === "Pending" && (
                <div className="approval-actions">
                  <button
                    type="button"
                    className="mobile-success-button"
                    onClick={() => {
                      const ok = window.confirm(`Create a limited SafePick account for ${request.name} and approve this authorization?`)
                      if (!ok) return
                      const result = onApprove(request.id)
                      if (result) {
                        setCreatedAccount({
                          name: request.name,
                          student: student?.name || "Student",
                          username: result.username,
                          tempPassword: result.tempPassword,
                        })
                      }
                    }}
                  >
                    CREATE ACCOUNT & APPROVE
                  </button>

                  <button
                    type="button"
                    className="mobile-danger-button"
                    onClick={() => {
                      const ok = window.confirm(`Reject ${request.name}'s fetcher request?`)
                      if (ok) onReject(request.id)
                    }}
                  >
                    REJECT REQUEST
                  </button>
                </div>
              )}

              {request.status === "Approved" && request.accountCreated && (
                <div className="safe-info">
                  Limited fetcher account created. The parent/guardian can view the temporary login credentials in Authorized Fetchers.
                </div>
              )}
            </div>
          )
        })}
      </div>

      {createdAccount && (
        <div className="manual-fallback-overlay" role="dialog" aria-modal="true">
          <div className="manual-fallback-modal account-created-modal">
            <div className="welcome-check">✓</div>
            <span className="eyebrow">ACCOUNT CREATED</span>
            <h3>{createdAccount.name} approved</h3>
            <p>The fetcher is now authorized for {createdAccount.student}. Temporary login credentials are available to the parent/guardian.</p>
            <DataRow label="Username" value={createdAccount.username} />
            <DataRow label="Temporary Password" value={createdAccount.tempPassword} />
            <button type="button" className="mobile-primary-button" onClick={() => setCreatedAccount(null)}>DONE</button>
          </div>
        </div>
      )}
    </div>
  )
}

function AdminCredentialCenter({ fetchers, students, onBack }) {
  const [printedIds, setPrintedIds] = useState([])

  const issuePrintedQr = (fetcherId) => {
    setPrintedIds((current) =>
      current.includes(fetcherId) ? current : [...current, fetcherId]
    )
  }

  return (
    <div className="mobile-page">
      <SubPageHeader
        title="School QR Credentials"
        subtitle="Only the school can issue printed QR passes"
        onBack={onBack}
      />

      <div className="safe-info gold-info">
        Digital QR credentials are available through active accounts. Only authorized school personnel can generate an official printed SafePick credential.
      </div>

      <div className="stack-list">
        {fetchers.map((fetcher) => {
          const linkedStudentNames = fetcher.studentIds
            .map((studentId) => students.find((student) => student.id === studentId)?.name)
            .filter(Boolean)
            .join(", ")
          const printed = printedIds.includes(fetcher.id)
          const canIssue = fetcher.accountStatus === "Active" && fetcher.studentIds.length > 0

          return (
            <div className="admin-request-card" key={fetcher.id}>
              <div className="request-person">
                <Avatar initials={getInitials(fetcher.name)} tone="blue" />
                <div>
                  <strong>{fetcher.name}</strong>
                  <span>{fetcher.relationship}</span>
                </div>
                <StatusPill
                  text={fetcher.accountStatus !== "Active" ? "ACCOUNT DISABLED" : printed ? "PRINTED" : canIssue ? "DIGITAL ACTIVE" : "NO ACTIVE AUTHORIZATION"}
                  tone={fetcher.accountStatus !== "Active" || !canIssue ? "danger" : printed ? "warning" : "success"}
                />
              </div>

              <DataRow label="Student(s)" value={linkedStudentNames || "None"} />
              <DataRow label="Credential" value={fetcher.credential} />

              <button
                type="button"
                disabled={!canIssue}
                className={printed ? "mobile-secondary-button" : "mobile-primary-button"}
                onClick={() => {
                  if (printed) {
                    window.alert("An official printed QR has already been generated in this demo session.")
                    return
                  }
                  issuePrintedQr(fetcher.id)
                  window.alert(`Official school QR generated for ${fetcher.name}.`)
                }}
              >
                {!canIssue ? "QR NOT AVAILABLE" : printed ? "OFFICIAL QR PRINTED" : "GENERATE & PRINT SCHOOL QR"}
              </button>
            </div>
          )
        })}
      </div>
    </div>
  )
}

function AdminRecords({ records, onOpen, onBack }) {
  return (
    <div className="mobile-page">
      <SubPageHeader title="Pickup Records" subtitle="Transaction & Post-Pickup History" onBack={onBack} />
      <div className="stack-list">
        {records.length === 0 && <EmptyState text="No pickup records yet." />}
        {records.map((record) => (
          <button type="button" className="small-record-card record-card-button" key={record.id} onClick={() => onOpen(record)}>
            <div>
              <strong>{record.studentName}</strong>
              <span>{record.fetcherName}</span>
              <small>{record.date}</small>
            </div>
            <div>
              <StatusPill
                text={record.trackingEligible ? record.trackingStatus : "RECORDED"}
                tone={record.trackingStatus === "Arrived Home" ? "success" : record.trackingEligible ? "blue" : "warning"}
              />
              <small>{record.time}</small>
              <b>VIEW →</b>
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

/* =========================================================
   SHARED SCREENS
========================================================= */

function NotificationScreen({ title, notifications, onOpen }) {
  return (
    <div className="mobile-page">
      <AppHeader title={title} subtitle="SafePick App Activity" />
      <NotificationList notifications={notifications} onOpen={onOpen} />
    </div>
  )
}

function NotificationList({ notifications, onOpen }) {
  return (
    <div className="stack-list">
      {notifications.length === 0 && <EmptyState text="No notifications yet." />}
      {notifications.map((notification) => {
        const clickable = Boolean(
          onOpen && (notification.recordId || notification.action || notification.fetcherId)
        )
        const content = (
          <>
            <div className={`notification-icon ${notification.type === "danger" ? "danger" : notification.type === "warning" ? "warning" : ""}`}>
              {notification.type === "danger" ? "!" : notification.type === "warning" ? "•" : "✓"}
            </div>
            <div className="notification-copy">
              <strong>{notification.title}</strong>
              <p>{notification.message}</p>
              <span>{notification.time}</span>
              {clickable && (
                <small>
                  {notification.recordId ? "Tap to view pickup / trip →" : "Tap to open details →"}
                </small>
              )}
            </div>
          </>
        )
        return clickable ? (
          <button
            type="button"
            className="notification-card notification-card-button"
            key={notification.id}
            onClick={() => onOpen(notification)}
          >
            {content}
          </button>
        ) : (
          <div className="notification-card" key={notification.id}>{content}</div>
        )
      })}
    </div>
  )
}

function SettingsScreen({
  role,
  onLogout,
}) {
  return (
    <div className="mobile-page">
      <AppHeader
        title="Settings"
        subtitle={role}
      />

      <SettingGroup
        title="PROFILE"
        items={[
          "Account Information",
          "Profile Information",
        ]}
      />

      <SettingGroup
        title="SECURITY"
        items={[
          "Change Password",
          "App Security",
        ]}
      />

      <SettingGroup
        title="SYSTEM"
        items={[
          "Connection Status",
          "Help & Support",
          "Privacy & Data Use",
        ]}
      />

      <button
        type="button"
        className="logout-button"
        onClick={onLogout}
      >
        LOG OUT
      </button>
    </div>
  )
}

/* =========================================================
   REUSABLE UI
========================================================= */

function RoleLayout({
  children,
  bottomNav,
}) {
  return (
    <div className="role-layout">
      <div className="role-content">
        {children}
      </div>

      {bottomNav}
    </div>
  )
}

function PhoneStatusBar() {
  return (
    <div className="phone-statusbar">
      <span>
        4:30
      </span>

      <span>
        ● ● ▰
      </span>
    </div>
  )
}

function BottomNav({
  items,
  active,
  onChange,
}) {
  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <button
          type="button"
          key={item.key}
          className={
            active === item.key
              ? "active"
              : ""
          }
          onClick={() =>
            onChange(item.key)
          }
        >
          <span>
            {item.symbol}
          </span>

          <small>
            {item.label}
          </small>
        </button>
      ))}
    </nav>
  )
}

function AppHeader({
  title,
  subtitle,
}) {
  return (
    <div className="mobile-app-header">
      <div>
        <span className="eyebrow">
          SAFEPICK APP
        </span>

        <h2>
          {title}
        </h2>

        <p>
          {subtitle}
        </p>
      </div>

      <div className="small-logo">
        S
      </div>
    </div>
  )
}

function SubPageHeader({
  title,
  subtitle,
  onBack,
}) {
  return (
    <div className="subpage-header">
      {onBack && (
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
        >
          ←
        </button>
      )}

      <div>
        <h2>
          {title}
        </h2>

        <p>
          {subtitle}
        </p>
      </div>
    </div>
  )
}

function StatusPill({
  text,
  tone = "blue",
}) {
  return (
    <span
      className={`status-pill ${tone}`}
    >
      {text}
    </span>
  )
}

function Avatar({
  initials,
  tone = "blue",
  large = false,
  xlarge = false,
}) {
  return (
    <div
      className={[
        "avatar",
        tone,
        large ? "large" : "",
        xlarge ? "xlarge" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {initials}
    </div>
  )
}

function PersonCard({
  name,
  subtitle,
  status,
  tone,
}) {
  return (
    <div className="person-list-card">
      <Avatar
        initials={getInitials(name)}
        tone="soft"
      />

      <div>
        <strong>
          {name}
        </strong>

        <span>
          {subtitle}
        </span>
      </div>

      <StatusPill
        text={status}
        tone={tone}
      />
    </div>
  )
}

function PersonSummary({
  title,
  name,
  subtitle,
  initials,
}) {
  return (
    <div className="person-summary">
      <Avatar
        initials={initials}
        tone="blue"
        large
      />

      <div>
        <span>
          {title}
        </span>

        <strong>
          {name}
        </strong>

        <small>
          {subtitle}
        </small>
      </div>
    </div>
  )
}

function DataRow({
  label,
  value,
}) {
  return (
    <div className="data-row">
      <span>
        {label}
      </span>

      <strong>
        {value}
      </strong>
    </div>
  )
}

function MiniStat({
  number,
  label,
  tone,
}) {
  return (
    <div
      className={`mini-stat ${tone}`}
    >
      <strong>
        {number}
      </strong>

      <span>
        {label}
      </span>
    </div>
  )
}

function SystemRow({
  label,
  value,
  tone,
}) {
  return (
    <div className="system-row">
      <span>
        {label}
      </span>

      <StatusPill
        text={value}
        tone={tone}
      />
    </div>
  )
}

function ClassCard({
  grade,
  section,
  students,
  onClick,
}) {
  return (
    <button
      type="button"
      className="class-card"
      onClick={onClick}
    >
      <span>
        {grade}
      </span>

      <strong>
        {section}
      </strong>

      <small>
        {students}
      </small>

      <b>
        VIEW PICKUP STATUS →
      </b>
    </button>
  )
}

function AdminModule({
  title,
  description,
  onClick,
}) {
  return (
    <button
      type="button"
      className="admin-module"
      onClick={onClick}
    >
      <div>
        <strong>
          {title}
        </strong>

        <span>
          {description}
        </span>
      </div>

      <b>
        →
      </b>
    </button>
  )
}

function SettingGroup({
  title,
  items,
}) {
  return (
    <div className="setting-group">
      <span>{title}</span>
      {items.map((item) => (
        <button
          type="button"
          key={item}
          onClick={() => window.alert(`${item}: This prototype screen is available in the planned production system. No settings are changed in the demo.`)}
        >
          {item}
          <b>→</b>
        </button>
      ))}
    </div>
  )
}

function CenteredState({
  icon,
  tone,
  eyebrow,
  title,
  description,
  buttonText,
  onButton,
  customButtons,
  customContent,
}) {
  return (
    <div className="centered-state">
      <div
        className={`state-icon ${tone}`}
      >
        {icon}
      </div>

      <span className="eyebrow">
        {eyebrow}
      </span>

      <h2>
        {title}
      </h2>

      <p>
        {description}
      </p>

      {customContent}

      {customButtons ? (
        <div className="button-stack">
          {customButtons}
        </div>
      ) : (
        <button
          type="button"
          className="mobile-primary-button"
          onClick={onButton}
        >
          {buttonText}
        </button>
      )}
    </div>
  )
}

function EmptyState({
  text,
}) {
  return (
    <div className="empty-state">
      {text}
    </div>
  )
}

function FakeQr() {
  const cells = useMemo(
    () =>
      Array.from(
        {
          length: 196,
        },
        (_, index) => {
          const row =
            Math.floor(index / 14)

          const col =
            index % 14

          const finder =
            (row < 5 &&
              col < 5) ||
            (row < 5 &&
              col > 8) ||
            (row > 8 &&
              col < 5)

          const pattern =
            (row * 7 +
              col * 5 +
              row * col) %
              8 <
            3

          return finder || pattern
        }
      ),
    []
  )

  return (
    <div
      className="fake-qr"
      aria-label="SafePick demo QR"
    >
      {cells.map(
        (filled, index) => (
          <span
            key={index}
            className={
              filled
                ? "filled"
                : ""
            }
          />
        )
      )}
    </div>
  )
}

/* =========================================================
   HELPERS
========================================================= */

function getRoutePoints(homeLocation) {
  const xPercent = Math.min(95, Math.max(5, homeLocation?.x ?? 82))
  const yPercent = Math.min(92, Math.max(8, homeLocation?.y ?? 74))
  const hx = 30 + (xPercent / 100) * 300
  const hy = 28 + (yPercent / 100) * 190
  const sx = 48
  const sy = 130

  return [
    [sx, sy],
    [sx + (hx - sx) * 0.18, sy + (hy - sy) * 0.08 - 8],
    [sx + (hx - sx) * 0.34, sy + (hy - sy) * 0.30 + 9],
    [sx + (hx - sx) * 0.51, sy + (hy - sy) * 0.44 - 7],
    [sx + (hx - sx) * 0.68, sy + (hy - sy) * 0.62 + 8],
    [sx + (hx - sx) * 0.84, sy + (hy - sy) * 0.82 - 5],
    [hx, hy],
  ]
}

function getRoutePoint(progress, points = getRoutePoints()) {
  const scaled = (Math.min(100, Math.max(0, progress)) / 100) * (points.length - 1)
  const index = Math.min(points.length - 2, Math.floor(scaled))
  const local = scaled - index
  const [x1, y1] = points[index]
  const [x2, y2] = points[index + 1]
  return { x: x1 + (x2 - x1) * local, y: y1 + (y2 - y1) * local }
}

function getInitials(name) {
  return name
    .split(" ")
    .map((part) => part[0])
    .slice(0, 2)
    .join("")
    .toUpperCase()
}

function statusTone(status) {
  if (
    status === "Picked Up"
  ) {
    return "success"
  }

  if (
    status ===
    "Fetcher Arrived"
  ) {
    return "blue"
  }

  return "warning"
}

export default App