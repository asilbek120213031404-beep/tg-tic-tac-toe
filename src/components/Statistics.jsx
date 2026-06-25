import { motion } from 'framer-motion';
import Card from './Card';
import { formatDate, formatTime } from '../utils/gameLogic';
import useGameStore from '../store/gameStore';

function StatBadge({ label, value, color }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <span className={`text-2xl font-bold ${color}`}>{value}</span>
      <span className="text-[11px] text-white/50 font-medium uppercase tracking-wider">{label}</span>
    </div>
  );
}

export default function Statistics() {
  const { statistics, matchHistory } = useGameStore();

  const winRate = statistics.totalGames > 0
    ? Math.round((statistics.xWins / statistics.totalGames) * 100)
    : 0;

  return (
    <div className="space-y-4">
      {/* Overview card */}
      <Card className="p-5">
        <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
          Overall Stats
        </h3>
        <div className="grid grid-cols-4 gap-2">
          <StatBadge label="Games" value={statistics.totalGames} color="text-white" />
          <StatBadge label="X Wins" value={statistics.xWins} color="text-[#229ED9]" />
          <StatBadge label="O Wins" value={statistics.oWins} color="text-[#6C63FF]" />
          <StatBadge label="Draws" value={statistics.draws} color="text-[#F59E0B]" />
        </div>

        {/* Win rate bar */}
        {statistics.totalGames > 0 && (
          <div className="mt-4">
            <div className="flex justify-between text-xs text-white/40 mb-1.5">
              <span>X Win Rate</span>
              <span>{winRate}%</span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#229ED9] to-[#6C63FF] rounded-full"
                initial={{ width: 0 }}
                animate={{ width: `${winRate}%` }}
                transition={{ duration: 0.8, ease: 'easeOut', delay: 0.3 }}
              />
            </div>
          </div>
        )}
      </Card>

      {/* Match history */}
      {matchHistory.length > 0 && (
        <Card className="p-5">
          <h3 className="text-white/60 text-xs font-semibold uppercase tracking-widest mb-4">
            Recent Matches
          </h3>
          <div className="space-y-2.5 max-h-48 overflow-y-auto">
            {matchHistory.slice(0, 8).map((match, i) => (
              <motion.div
                key={match.id}
                className="flex items-center justify-between py-2.5 px-3 rounded-[12px] bg-white/5 border border-white/5"
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.04 }}
              >
                <div className="flex items-center gap-2.5">
                  <div className={`
                    w-8 h-8 rounded-[10px] flex items-center justify-center text-sm font-bold
                    ${match.winner === 'X' ? 'bg-[#229ED9]/20 text-[#229ED9]' :
                      match.winner === 'O' ? 'bg-[#6C63FF]/20 text-[#6C63FF]' :
                      'bg-[#F59E0B]/20 text-[#F59E0B]'}
                  `}>
                    {match.winner === 'draw' ? '–' : match.winner}
                  </div>
                  <div>
                    <div className="text-sm font-semibold text-white/90">
                      {match.winner === 'draw' ? 'Draw' : `Player ${match.winner} won`}
                    </div>
                    <div className="text-[11px] text-white/40">{formatDate(match.date)}</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-white/50">{formatTime(match.duration)}</div>
                  <div className="text-[11px] text-white/30">{match.moves} moves</div>
                </div>
              </motion.div>
            ))}
          </div>
        </Card>
      )}

      {matchHistory.length === 0 && (
        <div className="text-center py-8 text-white/30 text-sm">
          No matches played yet
        </div>
      )}
    </div>
  );
}
