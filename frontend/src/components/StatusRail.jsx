const STAGES = ["Applied", "Shortlisted", "Selected"];

/**
 * Renders the recruitment pipeline as a literal rail: a dot per stage,
 * connected by lines that fill in as the application progresses.
 * A "Rejected" status breaks the rail in red at the stage it happened.
 */
const StatusRail = ({ status }) => {
  const isRejected = status === "Rejected";
  const currentIndex = isRejected ? 1 : STAGES.indexOf(status);

  return (
    <div>
      <div className="rail">
        {STAGES.map((stage, i) => (
          <div className="rail-step" key={stage}>
            <div
              className={`rail-dot ${
                i <= currentIndex ? (isRejected && i === currentIndex ? "rejected" : "filled") : ""
              }`}
            />
            {i < STAGES.length - 1 && (
              <div
                className={`rail-line ${
                  i < currentIndex ? (isRejected && i === currentIndex ? "rejected" : "filled") : ""
                }`}
              />
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-1.5 eyebrow">
        {STAGES.map((stage) => (
          <span key={stage}>{stage}</span>
        ))}
      </div>
      {isRejected && <p className="text-status-rejected text-sm mt-1 font-medium">Rejected</p>}
    </div>
  );
};

export default StatusRail;
