import { useQuery } from "@tanstack/react-query"
import { getTasks } from "../../services/wordServices"
import { useAuth } from "../../auth/useAuth";
import NoTasks from "../NoTasksComponent/NoTasks";
import TrainingRoom from "../TrainingRoom/TrainingRoom";

export default function TrainingPage () {
  const { isAuthenticated } = useAuth();

  const { data } = useQuery({
    queryKey: ['tasks'],
    queryFn: () => getTasks(),
    enabled: Boolean(isAuthenticated),
  });

    return (
        <main>
            {data && 
                (data.tasks.length === 0 ? (
            <NoTasks />
            ) : (
            <TrainingRoom tasks={data.tasks} />
            ))}
        </main>
    )
};