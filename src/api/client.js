const API_BASE_URL = 'http://localhost:8000/api';

export async function submitComplaintToBackend(description, location = "Main Road, Karachi") {
  try {
    const response = await fetch(`${API_BASE_URL}/complaints`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ description, location }),
    });
    
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    
    return await response.json();
  } catch (error) {
    console.warn("Backend API unavailable, utilizing local client state:", error);
    return null;
  }
}

export async function fetchComplaintsFromBackend(filters = {}) {
  try {
    const params = new URLSearchParams();
    if (filters.category && filters.category !== 'All') params.append('category', filters.category);
    if (filters.priority && filters.priority !== 'All') params.append('priority', filters.priority);
    if (filters.status && filters.status !== 'All') params.append('status', filters.status);

    const response = await fetch(`${API_BASE_URL}/complaints?${params.toString()}`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn("Backend API unavailable:", error);
    return null;
  }
}

export async function fetchAnalyticsSummaryFromBackend() {
  try {
    const response = await fetch(`${API_BASE_URL}/analytics/summary`);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    return await response.json();
  } catch (error) {
    console.warn("Backend API unavailable:", error);
    return null;
  }
}
