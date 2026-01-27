import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const tasks = [
  {
    id: 1,
    title: "Design homepage",
    status: "In Progress",
    priority: "High",
  },
  {
    id: 2,
    title: "Implement authentication",
    status: "Pending",
    priority: "Medium",
  },
  {
    id: 3,
    title: "Set up database",
    status: "Completed",
    priority: "High",
  }
]

export default function Tasks() {
  return (
    <div className="flex flex-col gap-4 p-0 w-full h-screen">
      <div className="text-left">
        <h2 className="text-2xl">Welcome back!</h2>
        <p>Here's a list of your tasks.</p>
      </div>

      <div className="rounded-md border">
        <Table className="text-left">
          <TableHeader>
            <TableRow>
              <TableHead>Task</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>{task.id}</TableCell>
                <TableCell>{task.title}</TableCell>
                <TableCell>{task.status}</TableCell>
                <TableCell>{task.priority}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}