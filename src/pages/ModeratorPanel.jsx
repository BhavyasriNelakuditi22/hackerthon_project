import React from 'react';
import { useData } from '../contexts/DataContext';

export default function ModeratorPanel() {
  const {
    issues,
    updateIssueStatus,
    flagIssue,
    removeIssue,
    flaggedPeople,
    unflagPerson,
  } = useData();

  return (
    <div className="page moderator">
      <h2>Moderator Panel</h2>
      <p>Review reported issues and manage flagged citizens.</p>

      {/* ===================== 1. ISSUE MODERATION ===================== */}
      <section>
        <h3>All Issues</h3>
        {issues.length === 0 ? (
          <p>No issues submitted yet.</p>
        ) : (
          <div className="issue-list">
            {issues.map((issue) => (
              <div key={issue.id} className="policy-issue">
                <h4>{issue.title}</h4>
                <p>{issue.description}</p>
                <small>
                  Status: {issue.status}{' '}
                  {issue.flagged && <strong>(Flagged)</strong>}
                </small>

                <div style={{ marginTop: '6px' }}>
                  <button
                    className="btn-primary-local"
                    onClick={() => updateIssueStatus(issue.id, 'open')}
                  >
                    Mark Open
                  </button>

                  <button
                    className="btn-primary-local"
                    onClick={() => updateIssueStatus(issue.id, 'in_progress')}
                  >
                    Mark In Progress
                  </button>

                  <button
                    className="btn-primary-local"
                    onClick={() => updateIssueStatus(issue.id, 'closed')}
                  >
                    Close
                  </button>

                  <button
                    className="btn-flag"
                    onClick={() => flagIssue(issue.id, !issue.flagged)}
                  >
                    {issue.flagged ? 'Unflag Issue' : 'Flag Issue'}
                  </button>

                  <button
                    className="btn-clear"
                    onClick={() => removeIssue(issue.id)}
                  >
                    Delete Issue
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* ===================== 2. FLAGGED CITIZENS ===================== */}
      <section style={{ marginTop: '24px' }}>
        <h3>Flagged Citizens (from Politician)</h3>
        {flaggedPeople.length === 0 ? (
          <p>No citizens flagged at the moment.</p>
        ) : (
          <ul className="flagged-list">
            {flaggedPeople.map((person) => (
              <li key={person.id} className="flagged-item">
                <div>
                  <strong>{person.name}</strong>
                  <div>Reason: {person.reason}</div>
                  <div>Flagged by: {person.flaggedBy}</div>
                  <div>
                    Flagged at:{' '}
                    {new Date(person.flaggedAt).toLocaleString()}
                  </div>
                </div>

                <button
                  className="btn-clear"
                  onClick={() => unflagPerson(person.id)}
                >
                  Clear Flag
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}