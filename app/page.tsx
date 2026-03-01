import './leaderboard.css';

export default function Home() {
  const players = [
    { rank: '01', name: 'Apex_Dev', avatar: '#FFA500', points: 4120 },
    { rank: '02', name: 'ZeroLatency', avatar: '#87CEEB', points: 3945 },
    { rank: '03', name: 'Latency', avatar: 'red', points: 3998 },
    { rank: '13', name: 'You', avatar: '#A9A9A9', points: 850 },
    { rank: '14', name: 'DevSlayer', avatar: '#808080', points: 845, highlighted: true },
  ];

  return (
    <section className="leaderboard-section">
      <div className="section-content">
        <div className="section-header">
          <h1 className="section-title">Top Players</h1>
          <p className="section-subtitle">The best of the best. Can you knock them off the throne?</p>
        </div>

        <div className="leaderboard-card">
          <div className="table-header">
            <div className="col rank-col">RANK</div>
            <div className="col player-col">PLAYER</div>
            <div className="col rp-col">RP</div>
          </div>

          <div className="table-body">
            {players.map((player, index) => (
              <div
                key={index}
                className={`table-row ${player.highlighted ? 'highlighted' : ''}`}
              >
                <div className="col rank-col">#{player.rank}</div>
                <div className="col player-col">
                  <div className="player-info">
                    <div
                      className="player-avatar"
                      style={{ backgroundColor: player.avatar }}
                    ></div>
                    <span className="player-name">{player.name}</span>
                  </div>
                </div>
                <div className="col rp-col">{player.points.toLocaleString()}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card-footer">
          <a href="#" className="view-full-link">
            View Full Leaderboard
          </a>
        </div>
      </div>
    </section>
  );
}
