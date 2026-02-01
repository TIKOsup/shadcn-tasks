import { useState } from "react"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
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
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { ArrowDown, ArrowRight, ArrowUp, Ellipsis, Timer } from "lucide-react"

const INITIAL_TASKS = [
  {
    id: 1,
    taskId: "TASK-8782",
    title: "You can't compres the program without quantifying the open-source SSD pixel!",
    status: "In Progress",
    priority: "Medium",
    tags: ["Documentation"],
  },
  {
    id: 2,
    taskId: "TASK-7878",
    title: "Try to calculate the EXE feed, maybe it will index the multi-byte pixel!",
    status: "Backlog",
    priority: "Medium",
    tags: ["Documentation"],
  },
  {
    id: 3,
    taskId: "TASK-7839",
    title: "We need to bypass the neural TCP card!",
    status: "Todo",
    priority: "High",
    tags: ["Bug"],
  },
  {
    id: 4,
    taskId: "TASK-7823",
    title: "The AGP application is down, navigate the online sensor so we can program the HDD microchip!",
    status: "In Progress",
    priority: "Low",
    tags: ["Enhancement", "UI"],
  },
  {
    id: 5,
    taskId: "TASK-5562",
    title: "The SAS interface is down, bypass the open-source pixel so we can back up the PNG bandwidth!",
    status: "Backlog",
    priority: "Medium",
    tags: ["Feature"],
  },
  {
    id: 6,
    taskId: "TASK-3345",
    title: "We need to index the multi-byte SMTP protocol!",
    status: "Todo",
    priority: "High",
    tags: ["Bug"],
  },
  {
    id: 7,
    taskId: "TASK-1123",
    title: "Try to compress the SQL array, maybe it will hack the neural firewall!",
    status: "In Progress",
    priority: "Low",
    tags: [],
  },
  {
    id: 8,
    taskId: "TASK-1098",
    title: "You can't parse the program without synthesizing the digital AI bandwidth!",
    status: "Backlog",
    priority: "High",
    tags: ["Feature"],
  },
  {
    id: 9,
    taskId: "TASK-1001",
    title: "We need to connect the optical SMTP protocol!",
    status: "Todo",
    priority: "Medium",
    tags: ["Bug"],
  }
]

export default function Tasks() {
  const [tasks, setTasks] = useState(INITIAL_TASKS)
  const [selected, setSelected] = useState<number[]>([])
  const [taskId, setTaskId] = useState("")
  const [title, setTitle] = useState("")
  const [status, setStatus] = useState("")
  const [open, setOpen] = useState(false)

  const handleAddTask = () => {
    if (title.trim() && status.trim()) {
      const newTask = {
        id: tasks.length + 1,
        taskId,
        title,
        status,
        priority: "Low", // Default priority
        tags: ["Enhancement"],
      }
      setTasks([...tasks, newTask])
      setTaskId("")
      setTitle("")
      setStatus("")
      setOpen(false)
    }
  }

  const handleDeleteTask = (id: number) => {
    setTasks((prev) => prev.filter((task) => task.id !== id))
    setSelected((prev) => prev.filter((selectedId) => selectedId !== id))
  }

  const handleSelectAll = (checked: boolean) => {
    setSelected(checked ? tasks.map((task) => task.id) : [])
  }

  const handleSelectRow = (id: number, checked: boolean) => {
    setSelected((prev) =>
      checked ? [...prev, id] : prev.filter((selectedId) => selectedId !== id)
    )
  }

  const isAllSelected = tasks.length > 0 && selected.length === tasks.length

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
                <Label htmlFor="task">Task ID</Label>
                <Input
                  id="task"
                  name="task"
                  value={taskId}
                  onChange={(e) => setTaskId(e.target.value)}
                />
              </div>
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
                  checked={isAllSelected}
                  onCheckedChange={(val) => handleSelectAll(val === true)}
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
                <TableCell>{task.taskId}</TableCell>
                <TableCell className="align-middle whitespace-nowrap">
                  <div className="flex flex-nowrap gap-2 items-center flex-shrink-0">
                    {task.tags.map((tag, index) => (
                    <Badge key={index} variant="outline">
                      {tag}
                    </Badge>
                    ))}
                    <span className="max-w-[500px] truncate">
                      {task.title}
                    </span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex w-[100px] items-center gap-2">
                    <Timer className="w-4 h-4 inline-block" />
                    <span>{task.status}</span>
                  </div>
                </TableCell>
                <TableCell>
                  <div className="flex w-[100px] items-center gap-2">
                    {task.priority === "High" && <ArrowUp className="w-4 h-4 inline-block" />}
                    {task.priority === "Medium" && <ArrowRight className="w-4 h-4 inline-block" />}
                    {task.priority === "Low" && <ArrowDown className="w-4 h-4 inline-block" />}
                    <span>{task.priority}</span>
                  </div>
                </TableCell>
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
                          onClick={() => {
                            handleDeleteTask(task.id)
                            toast("Task \"" + task.taskId + "\" has been deleted", {
                              position: "bottom-right",
                              action: {
                                label: "Undo",
                                onClick: () => {
                                  setTasks((prev) => [...prev, task])
                                },
                              }
                            })
                          }}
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