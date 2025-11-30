import React, { createContext, useContext, useEffect, useState } from 'react';
import { v4 as uuidv4 } from 'uuid';

const DataContext = createContext();

// Load issues from localStorage
function loadIssues() {
  try {
    const raw = localStorage.getItem('politics_issues');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

// ✅ Load flagged people from localStorage
function loadFlaggedPeople() {
  try {
    const raw = localStorage.getItem('politics_flagged_people');
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    return [];
  }
}

export function DataProvider({ children }) {
  // Issues state
  const [issues, setIssues] = useState(() => loadIssues());

  // ✅ Flagged people state (now persisted)
  const [flaggedPeople, setFlaggedPeople] = useState(() => loadFlaggedPeople());

  // Save issues whenever they change
  useEffect(() => {
    localStorage.setItem('politics_issues', JSON.stringify(issues));
  }, [issues]);

  // ✅ Save flagged people whenever they change
  useEffect(() => {
    localStorage.setItem('politics_flagged_people', JSON.stringify(flaggedPeople));
  }, [flaggedPeople]);

  // Create a new issue
  function createIssue({ title, description, location, authorId }) {
    const issue = {
      id: uuidv4(),
      title,
      description,
      location,
      status: 'open',
      authorId,
      createdAt: Date.now(),
      comments: [],
      flagged: false,
    };
    setIssues((s) => [issue, ...s]);
    return issue;
  }

  // Add a comment to an issue
  function addComment(issueId, { authorId, text }) {
    setIssues((s) =>
      s.map((issue) =>
        issue.id === issueId
          ? {
              ...issue,
              comments: [
                ...issue.comments,
                { id: uuidv4(), authorId, text, createdAt: Date.now() },
              ],
            }
          : issue
      )
    );
  }

  // Update issue status (open / in_progress / closed)
  function updateIssueStatus(issueId, status) {
    setIssues((s) =>
      s.map((issue) => (issue.id === issueId ? { ...issue, status } : issue))
    );
  }

  // Flag/unflag an issue (separate from flagging citizens)
  function flagIssue(issueId, flagged = true) {
    setIssues((s) =>
      s.map((issue) => (issue.id === issueId ? { ...issue, flagged } : issue))
    );
  }

  // Remove an issue completely
  function removeIssue(issueId) {
    setIssues((s) => s.filter((i) => i.id !== issueId));
  }

  // ✅ Flag a person (citizen) – used by PoliticianPanel
  // person: { id, name, reason, flaggedBy, flaggedAt }
  const flagPerson = (person) => {
    setFlaggedPeople((prev) => {
      const exists = prev.find((p) => p.id === person.id);
      if (exists) return prev; // avoid duplicate flags
      return [...prev, { ...person, flaggedAt: new Date().toISOString() }];
    });
  };

  // ✅ Unflag a person – used by ModeratorPanel
  const unflagPerson = (personId) => {
    setFlaggedPeople((prev) => prev.filter((p) => p.id !== personId));
  };

  // Values available to the whole app
  const value = {
    issues,
    createIssue,
    addComment,
    updateIssueStatus,
    flagIssue,
    removeIssue,

    // ✅ new flagging-related values
    flaggedPeople,
    flagPerson,
    unflagPerson,
  };

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
}

export function useData() {
  return useContext(DataContext);
}