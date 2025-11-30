import React from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

export default function PoliticianPanel() {
  const { issues, updateIssueStatus, addComment, flagPerson } = useData(); // added flagPerson
  const { currentUser } = useAuth();

  // show only non-closed issues
  const myIssues = issues.filter((i) => i.status !== 'closed');

  function respond(issueId) {
    const text = prompt('Enter response to citizens');
    if (!text) return;
    addComment(issueId, { authorId: currentUser.id, text });
  }

  // flag handler
  function handleFlagCitizen(issue) {
    const reason = prompt('Why are you flagging this citizen?');
    if (!reason) return;

    flagPerson({
      id: issue.authorId,
      name: issue.citizenName || `Citizen ${issue.authorId}`,
      reason,
      flaggedBy: currentUser?.name || 'Politician',
    });
  }

  // ✅ IMPORTANT: wrap JSX in parentheses after return
  return (
    <div className="page politician">
      <h2>Politician Panel</h2>
      <p>Respond to concerns and post updates.</p>

      <div className="issue-list">
        {myIssues.length === 0 ? (
          <p>No issues assigned yet. Create an issue as a citizen to see it here.</p>
        ) : (
          myIssues.map((i) => (
            <div key={i.id} className="policy-issue">
              <h4>{i.title}</h4>
              <p>{i.description}</p>
              <small>Status: {i.status}</small>
              <div>
                <button
                  className="btn-primary-local"
                  onClick={() => respond(i.id)}
                >
                  Respond
                </button>

                <button
                  className="btn-primary-local"
                  onClick={() => updateIssueStatus(i.id, 'in_progress')}
                >
                  Mark In Progress
                </button>

                <button
                  className="btn-primary-local"
                  onClick={() => updateIssueStatus(i.id, 'closed')}
                >
                  Close
                </button>

                <button
                  className="btn-flag"
                  onClick={() => handleFlagCitizen(i)}
                >
                  Flag Citizen
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}