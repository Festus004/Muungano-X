import { motion } from 'framer-motion';
import Card from '../../components/ui/Card.jsx';
import Button from '../../components/ui/Button.jsx';

function LeaderboardList({ players }) {
  return (
    <div className="space-y-3">
      {players.map((player) => (
        <motion.div key={player.rank} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: player.rank * 0.05 }}>
          <Card className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="h-11 w-11 rounded-full overflow-hidden border border-slate-200 shadow-sm">
                <img src={player.avatar} alt={player.name} className="h-full w-full object-cover" />
              </div>
              <div>
                <p className="text-sm font-semibold">{player.name}</p>
                <p className="text-xs text-slate-500">Community champ</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-sm font-semibold">{player.points} XP</p>
              <Button variant="ghost">View</Button>
            </div>
          </Card>
        </motion.div>
      ))}
    </div>
  );
}

export default LeaderboardList;
