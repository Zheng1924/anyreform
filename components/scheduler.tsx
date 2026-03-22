"use client";

import { useState } from "react";
import { format, addDays, startOfWeek, isSameDay } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar } from "@/components/ui/calendar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Clock, User, CheckCircle, Calendar as CalendarIcon, ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { GlowingEffect } from "./glowing-effect";
import { ClickParticles, useClickParticles } from "./click-particles";

interface ClassSchedule {
  id: string;
  time: string;
  classType: string;
  instructor: string;
  instructorImage: string;
  duration: string;
  spots: number;
}

const mockClasses: ClassSchedule[] = [
  {
    id: "1",
    time: "7:00 AM",
    classType: "Reformer Flow",
    instructor: "Sarah Chen",
    instructorImage: "/pilates 1.jpg",
    duration: "50 min",
    spots: 4,
  },
  {
    id: "2",
    time: "9:00 AM",
    classType: "Sculpt & Burn",
    instructor: "Maya Johnson",
    instructorImage: "/Pilates 2.png",
    duration: "45 min",
    spots: 2,
  },
  {
    id: "3",
    time: "11:00 AM",
    classType: "Beginner Basics",
    instructor: "Emma Davis",
    instructorImage: "/Pilates 3.png",
    duration: "50 min",
    spots: 6,
  },
  {
    id: "4",
    time: "5:00 PM",
    classType: "Reformer Flow",
    instructor: "Sarah Chen",
    instructorImage: "/pilates 1.jpg",
    duration: "50 min",
    spots: 3,
  },
  {
    id: "5",
    time: "6:30 PM",
    classType: "Power Pilates",
    instructor: "Lisa Park",
    instructorImage: "/Pilates 4.png",
    duration: "55 min",
    spots: 5,
  },
  {
    id: "6",
    time: "8:00 PM",
    classType: "Stretch & Restore",
    instructor: "Maya Johnson",
    instructorImage: "/Pilates 2.png",
    duration: "40 min",
    spots: 8,
  },
];

export function Scheduler() {
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [selectedClass, setSelectedClass] = useState<ClassSchedule | null>(null);
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [bookingConfirmed, setBookingConfirmed] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", phone: "" });
  
  const { particleState, triggerParticles, resetParticles } = useClickParticles();

  const weekDays = Array.from({ length: 7 }, (_, i) => addDays(startOfWeek(new Date()), i));

  const handleDateSelect = (date: Date | undefined) => {
    setSelectedDate(date);
    setSelectedClass(null);
  };
  
  const handleDateClick = (date: Date | undefined, e: React.MouseEvent) => {
    setSelectedDate(date);
    setSelectedClass(null);
    triggerParticles(e);
    setTimeout(resetParticles, 800);
  };

  const handleClassSelect = (cls: ClassSchedule, e: React.MouseEvent) => {
    setSelectedClass(cls);
    triggerParticles(e);
    setTimeout(() => {
      resetParticles();
      setShowBookingModal(true);
    }, 400);
  };

  const handleBooking = (e: React.MouseEvent) => {
    e.preventDefault();
    triggerParticles(e);
    setTimeout(() => {
      resetParticles();
      setBookingConfirmed(true);
    }, 400);
  };

  const handleCloseModal = () => {
    setShowBookingModal(false);
    setBookingConfirmed(false);
    setSelectedClass(null);
    setFormData({ name: "", email: "", phone: "" });
  };

  return (
    <div className="w-full max-w-6xl mx-auto px-4">
      <ClickParticles 
        trigger={particleState.trigger} 
        x={particleState.x} 
        y={particleState.y}
        onComplete={resetParticles}
      />

      {/* Header */}
      <div className="text-center mb-12">
        <motion.h2 
          className="text-4xl md:text-5xl font-bold mb-4 text-foreground"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Book Your Class
        </motion.h2>
        <motion.p 
          className="text-muted-foreground text-lg"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
        >
          Select a date and choose your perfect class
        </motion.p>
      </div>

      {/* Calendar Strip */}
      <motion.div 
        className="mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.2 }}
      >
        <div className="flex items-center justify-center gap-2 mb-6">
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <ChevronLeft className="h-5 w-5" />
          </Button>
          
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {weekDays.map((day) => {
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              const isToday = isSameDay(day, new Date());
              
              return (
                <GlowingEffect key={day.toISOString()} glowColor={isSelected ? "hsl(var(--primary))" : "transparent"}>
                  <Button
                    variant={isSelected ? "default" : "outline"}
                    className={cn(
                      "flex flex-col items-center min-w-[70px] h-auto py-3 px-4 rounded-xl transition-all",
                      isSelected && "bg-primary text-primary-foreground shadow-lg"
                    )}
                    onClick={(e) => handleDateClick(day, e)}
                  >
                    <span className="text-xs uppercase tracking-wider mb-1">
                      {format(day, "EEE")}
                    </span>
                    <span className="text-xl font-bold">
                      {format(day, "d")}
                    </span>
                    {isToday && <Badge variant="secondary" className="mt-1 text-[10px]">Today</Badge>}
                  </Button>
                </GlowingEffect>
              );
            })}
          </div>
          
          <Button variant="ghost" size="icon" className="hidden md:flex">
            <ChevronRight className="h-5 w-5" />
          </Button>
        </div>

        {/* Full Calendar Toggle */}
        <div className="flex justify-center">
          <Calendar
            mode="single"
            selected={selectedDate}
            onSelect={handleDateSelect}
            className="rounded-md border shadow-sm bg-card"
          />
        </div>
      </motion.div>

      {/* Class List */}
      <AnimatePresence mode="wait">
        {selectedDate && (
          <motion.div
            key={selectedDate.toISOString()}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            <h3 className="text-xl font-semibold mb-4 flex items-center gap-2">
              <CalendarIcon className="h-5 w-5 text-primary" />
              Classes for {format(selectedDate, "EEEE, MMMM d")}
            </h3>

            <div className="grid gap-4">
              {mockClasses.map((cls, index) => (
                <motion.div
                  key={cls.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <GlowingEffect glowColor="hsl(var(--primary))">
                    <div
                      className={cn(
                        "group relative bg-card border rounded-xl p-5 cursor-pointer transition-all",
                        "hover:border-primary/50 hover:shadow-lg",
                        selectedClass?.id === cls.id && "border-primary ring-2 ring-primary/20"
                      )}
                      onClick={(e) => handleClassSelect(cls, e)}
                    >
                      <div className="flex items-center gap-5">
                        {/* Time */}
                        <div className="flex flex-col items-center min-w-[80px]">
                          <span className="text-2xl font-bold text-foreground">{cls.time}</span>
                          <span className="text-xs text-muted-foreground flex items-center gap-1">
                            <Clock className="h-3 w-3" /> {cls.duration}
                          </span>
                        </div>

                        {/* Divider */}
                        <div className="w-px h-16 bg-border"></div>

                        {/* Class Info */}
                        <div className="flex-1">
                          <h4 className="text-lg font-semibold mb-1">{cls.classType}</h4>
                          <div className="flex items-center gap-4 text-sm text-muted-foreground">
                            <div className="flex items-center gap-2">
                              <div 
                                className="w-8 h-8 rounded-full bg-cover bg-center"
                                style={{ backgroundImage: `url(${cls.instructorImage})` }}
                              />
                              <span>{cls.instructor}</span>
                            </div>
                          </div>
                        </div>

                        {/* Spots Badge */}
                        <Badge 
                          variant={cls.spots <= 3 ? "destructive" : "secondary"}
                          className="ml-auto"
                        >
                          {cls.spots} spots left
                        </Badge>
                      </div>
                    </div>
                  </GlowingEffect>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Booking Modal */}
      <Dialog open={showBookingModal} onOpenChange={handleCloseModal}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              {bookingConfirmed ? "Booking Confirmed!" : "Complete Your Booking"}
            </DialogTitle>
          </DialogHeader>

          <AnimatePresence mode="wait">
            {!bookingConfirmed ? (
              <motion.div
                key="form"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6 pt-4"
              >
                {selectedClass && (
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="font-semibold">{selectedClass.classType}</p>
                    <p className="text-sm text-muted-foreground">
                      {format(selectedDate!, "EEEE, MMMM d")} at {selectedClass.time}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      with {selectedClass.instructor}
                    </p>
                  </div>
                )}

                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-1 block">Full Name</label>
                    <Input 
                      placeholder="Enter your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Email</label>
                    <Input 
                      type="email"
                      placeholder="you@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1 block">Phone</label>
                    <Input 
                      type="tel"
                      placeholder="(555) 123-4567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                </div>

                <GlowingEffect>
                  <Button 
                    className="w-full"
                    size="lg"
                    onClick={handleBooking}
                    disabled={!formData.name || !formData.email}
                  >
                    Confirm Booking
                  </Button>
                </GlowingEffect>
              </motion.div>
            ) : (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-8 space-y-6"
              >
                <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto">
                  <CheckCircle className="w-10 h-10 text-primary" />
                </div>
                
                <div>
                  <p className="text-lg font-medium">
                    You're all set, {formData.name}!
                  </p>
                  <p className="text-muted-foreground">
                    {selectedClass?.classType} on {format(selectedDate!, "MMMM d")} at {selectedClass?.time}
                  </p>
                </div>

                <div className="flex gap-3">
                  <Button variant="outline" className="flex-1" onClick={handleCloseModal}>
                    Close
                  </Button>
                  <Button className="flex-1">
                    Add to Calendar
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </DialogContent>
      </Dialog>
    </div>
  );
}
