import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogFooter,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Ellipsis } from "lucide-react"

const initialTasks = [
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
  const [tasks, setTasks] = useState(initialTasks)
  const [selected, setSelected] = useState<number[]>([])
  const [title, setTitle] = useState("")
  const [status, setStatus] = useState("")
  const [open, setOpen] = useState(false)

  const handleAddTask = () => {
    if (title.trim() && status.trim()) {
      const newTask = {
        id: tasks.length + 1,
        title,
        status,
        priority: "Low", // Default priority
      }
      setTasks([...tasks, newTask])
      setTitle("")
      setStatus("")
      setOpen(false)
    }
  }

  const handleDeleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
  }

  const handleSelectAll = (checked: boolean) => {
    setSelected(checked ? tasks.map((task) => task.id) : [])
  }

  const handleSelectRow = (id: number, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((selectedId) => selectedId !== id)
    )
  }

  return (
    <div className="flex flex-col gap-4 p-0 w-full h-screen">
      <div className="text-left">
        <h2 className="text-2xl">Welcome back!</h2>
        <p className="text-sm">Here's a list of your tasks.</p>
      </div>

      <div className="ml-auto">
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button size="sm">Add Task</Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader className="text-left">
              <DialogTitle>Create Task</DialogTitle>
              <DialogDescription>
                Adding a new task to your task list.
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4">
              <div className="grid gap-3">
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  name="title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                />
              </div>
              <div className="grid gap-3">
                <Label htmlFor="status">Status</Label>
                <Input
                  id="status"
                  name="status"
                  value={status}
                  onChange={(e) => setStatus(e.target.value)}
                />
              </div>
            </div>
            <DialogFooter className="flex flex-row justify-end">
              <DialogClose asChild>
                <Button variant="outline" size="sm">Cancel</Button>
              </DialogClose>
              <Button type="submit" size="sm" onClick={handleAddTask}>Create Task</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      <div className="rounded-md border">
        <Table className="text-left">
          <TableHeader>
            <TableRow>
              <TableHead>
                <Checkbox
                  onCheckedChange={handleSelectAll}
                />
              </TableHead>
              <TableHead>Task</TableHead>
              <TableHead>Title</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Priority</TableHead>
              <TableHead></TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {tasks.map((task) => (
              <TableRow key={task.id}>
                <TableCell>
                  <Checkbox
                    checked={selected.includes(task.id)}
                    onCheckedChange={(checked) =>
                      handleSelectRow(task.id, Boolean(checked))
                    }
                  />
                </TableCell>
                <TableCell>{task.id}</TableCell>
                <TableCell>{task.title}</TableCell>
                <TableCell>{task.status}</TableCell>
                <TableCell>{task.priority}</TableCell>
                <TableCell>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="sm">
                        <Ellipsis />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuGroup>
                        <DropdownMenuItem>Edit</DropdownMenuItem>
                        <DropdownMenuItem>Make a copy</DropdownMenuItem>
                        <DropdownMenuSeparator />
                      </DropdownMenuGroup>
                      <DropdownMenuGroup>
                        <DropdownMenuItem
                          variant="destructive"
                          onClick={() => handleDeleteTask(task.id)}
                        >
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuGroup>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  )
}