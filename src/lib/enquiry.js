async function insertEnquiry(table, row) {
  let projectUrl = String(import.meta.env.VITE_SUPABASE_URL || "");
  while (projectUrl.endsWith("/")) projectUrl = projectUrl.slice(0, -1);
  const publishableKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY;

  if (!projectUrl || !publishableKey) {
    return { sent: false, reason: "not-configured" };
  }

  const response = await fetch(projectUrl + "/rest/v1/" + table, {
    method: "POST",
    headers: {
      apikey: publishableKey,
      "Content-Type": "application/json",
      Prefer: "return=minimal",
    },
    body: JSON.stringify(row),
  });

  if (!response.ok) {
    if (response.status === 429) {
      throw new Error("Too many attempts. Please wait a moment and try again.");
    }
    throw new Error("The enquiry could not be submitted. Please try again later.");
  }

  return { sent: true };
}

export async function sendSchoolEnquiry(payload) {
  const phoneDigits = String(payload.phone || "").replace(/\D/g, "");
  if (String(payload.parentName || "").trim().length < 2) {
    throw new Error("Please enter the parent or guardian's full name.");
  }
  if (phoneDigits.length < 7 || phoneDigits.length > 15) {
    throw new Error("Please enter a valid phone number with 7 to 15 digits.");
  }
  if (String(payload.classInterest || "").trim().length < 2) {
    throw new Error("Please enter the class or level you are asking about.");
  }
  if (payload.consent !== true) {
    throw new Error("Please confirm that the school may use your details to reply.");
  }

  return insertEnquiry("school_admissions_enquiries", {
    parent_name: payload.parentName,
    student_name: payload.studentName || null,
    phone: payload.phone,
    class_interest: payload.classInterest,
    preferred_contact: payload.preferredContact,
    message: payload.message || "",
    consent: true,
  });
}
