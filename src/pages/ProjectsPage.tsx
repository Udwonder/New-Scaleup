import { Projects } from '../components/Projects';
import { DeepDive } from '../components/DeepDive';

export function ProjectsPage() {
  return (
    <div className="pt-24 bg-slate-50 dark:bg-slate-950 min-h-screen transition-colors duration-300">
      <Projects />
      <DeepDive />
    </div>
  );
}
