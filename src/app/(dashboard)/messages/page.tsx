"use client";

import { useState } from "react";
import { Send, Image as ImageIcon } from "lucide-react";
import { format } from "date-fns";
import { conversations, chatMessages } from "@/lib/mock-data";
import { ChatMessage } from "@/types";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export default function MessagesPage() {
  const [activeConvId, setActiveConvId] = useState<string>(conversations[0]?.id);
  const [inputMsg, setInputMsg] = useState("");
  const [localMessages, setLocalMessages] = useState<Record<string, ChatMessage[]>>(chatMessages);

  const activeConv = conversations.find(c => c.id === activeConvId);
  const messages = activeConv ? (localMessages[activeConv.id] || []) : [];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputMsg.trim() || !activeConv) return;
    
    const newMsg: ChatMessage = {
      id: "m_new_" + Date.now(),
      senderId: "d1",
      senderRole: "doctor",
      content: inputMsg,
      createdAt: new Date().toISOString()
    };
    
    setLocalMessages(prev => ({
      ...prev,
      [activeConv.id]: [...(prev[activeConv.id] || []), newMsg]
    }));
    
    setInputMsg("");
  };

  return (
    <div className="flex h-[calc(100vh-140px)] border rounded-md overflow-hidden bg-background">
      {/* Left Column - Conversation List */}
      <div className="w-80 border-r flex flex-col shrink-0">
        <div className="p-4 border-b bg-muted/30">
          <Input type="search" placeholder="Tìm kiếm tin nhắn..." className="bg-background" />
        </div>
        <ScrollArea className="flex-1">
          <div className="divide-y divide-border">
            {conversations.map(conv => (
              <div 
                key={conv.id}
                onClick={() => setActiveConvId(conv.id)}
                className={cn(
                  "flex items-start gap-3 p-4 cursor-pointer hover:bg-muted/50 transition-colors",
                  activeConvId === conv.id ? "bg-muted/50 border-l-4 border-l-primary/60 pr-3" : "border-l-4 border-l-transparent"
                )}
              >
                <Avatar className="w-10 h-10 border border-muted-foreground/20 shrink-0">
                  <AvatarFallback className={cn("text-xs font-semibold", activeConvId === conv.id ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary")}>
                    {conv.patient.fullName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1 w-full min-w-0">
                  <div className="flex justify-between items-center mb-1">
                    <span className="font-semibold text-sm truncate pr-2 text-foreground">{conv.patient.fullName}</span>
                    <span className="text-[10px] text-muted-foreground whitespace-nowrap">
                      {format(new Date(conv.lastMessageAt), "HH:mm")}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <p className={cn("text-xs truncate w-full", conv.unreadCount > 0 ? "font-medium text-foreground" : "text-muted-foreground")}>
                      {conv.lastMessage}
                    </p>
                    {conv.unreadCount > 0 && (
                      <span className="ml-2 bg-destructive text-destructive-foreground w-4 h-4 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Right Column - Chat Area */}
      {activeConv ? (
        <div className="flex flex-col flex-1 min-w-0">
          <div className="p-4 border-b flex items-center gap-3 bg-muted/10 h-[69px] shrink-0">
             <Avatar className="w-9 h-9">
               <AvatarFallback className="bg-primary/10 text-primary font-bold">{activeConv.patient.fullName.charAt(0)}</AvatarFallback>
             </Avatar>
             <div>
                <h3 className="font-semibold text-sm">{activeConv.patient.fullName}</h3>
                <p className="text-xs text-muted-foreground">Chăm sóc sau khám</p>
             </div>
          </div>
          
          <ScrollArea className="flex-1 p-4 bg-slate-50/50">
             <div className="flex flex-col gap-4 py-4 min-h-full justify-end">
               {messages.length === 0 ? (
                 <div className="text-center text-sm text-muted-foreground my-8">
                   Chưa có tin nhắn nào. Gửi tin nhắn đầu tiên để bắt đầu hỗ trợ.
                 </div>
               ) : (
                 messages.map(msg => {
                   const isDoc = msg.senderRole === "doctor";
                   return (
                     <div key={msg.id} className={cn("flex flex-col max-w-[75%]", isDoc ? "self-end items-end" : "self-start items-start")}>
                       <div className={cn(
                         "px-4 py-2 rounded-2xl text-sm break-words",
                         isDoc ? "bg-primary text-primary-foreground rounded-br-sm" : "bg-white border rounded-bl-sm shadow-sm"
                       )}>
                         {msg.content}
                       </div>
                       <span className="text-[10px] text-muted-foreground mt-1 mx-1">
                         {format(new Date(msg.createdAt), "HH:mm")}
                       </span>
                     </div>
                   );
                 })
               )}
             </div>
          </ScrollArea>
          
          <div className="p-4 border-t bg-background shrink-0 pl-14 relative group">
             <form onSubmit={handleSend} className="flex relative items-end">
                <Button 
                  type="button" 
                  variant="ghost" 
                  size="icon" 
                  className="absolute left-0 top-1/2 -translate-y-1/2 text-muted-foreground -ml-12"
                >
                  <ImageIcon className="w-5 h-5"/>
                </Button>
                <Input 
                  placeholder="Nhập tin nhắn..." 
                  value={inputMsg}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) => setInputMsg(e.target.value)}
                  className="pr-12 rounded-full bg-muted/50 border-transparent focus-visible:ring-primary focus-visible:border-primary flex-1 h-10"
                />
                <Button 
                  type="submit" 
                  size="icon" 
                  className="absolute right-0 top-1/2 -translate-y-1/2 h-8 w-8 rounded-full mb-0 mr-1 disabled:opacity-50"
                  disabled={!inputMsg.trim()}
                >
                  <Send className="w-4 h-4 ml-0.5" />
                </Button>
             </form>
          </div>
        </div>
      ) : (
        <div className="flex-1 flex items-center justify-center text-muted-foreground">
          Chọn một cuộc hội thoại để xem tin nhắn
        </div>
      )}
    </div>
  );
}
