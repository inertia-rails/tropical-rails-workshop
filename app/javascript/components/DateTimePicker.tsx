import { format } from "date-fns"
import { CalendarIcon } from "lucide-react"
import { useState } from "react"

import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

interface Props {
  name: string
  placeholder?: string
}

export function DateTimePicker({
  name,
  placeholder = "Pick a date & time",
}: Props) {
  const [date, setDate] = useState<Date | undefined>()
  const [time, setTime] = useState("09:00")

  const isoValue = date ? `${format(date, "yyyy-MM-dd")}T${time}` : ""

  return (
    <>
      <input type="hidden" name={name} value={isoValue} />
      <Popover>
        <PopoverTrigger asChild>
          <Button
            type="button"
            variant="outline"
            className="w-full justify-start text-left font-normal"
          >
            <CalendarIcon className="mr-2 size-4 shrink-0" />
            {date ? (
              `${format(date, "PPP")} at ${time}`
            ) : (
              <span className="text-muted-foreground">{placeholder}</span>
            )}
          </Button>
        </PopoverTrigger>
        <PopoverContent className="w-auto p-0" align="start">
          <Calendar mode="single" selected={date} onSelect={setDate} />
          <div className="border-t p-3">
            <label className="text-muted-foreground mb-1 block text-xs font-medium">
              Time
            </label>
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="border-input bg-background w-full rounded-md border px-3 py-2 text-sm"
            />
          </div>
        </PopoverContent>
      </Popover>
    </>
  )
}
