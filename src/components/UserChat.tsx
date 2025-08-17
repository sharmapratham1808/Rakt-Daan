
import { useState, useEffect, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { MessageCircle, Send, Users, Search, Phone, Video, MoreVertical } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";

interface ChatUser {
  id: string;
  name: string;
  avatar?: string;
  status: 'online' | 'offline' | 'away';
  lastSeen?: Date;
  unreadCount: number;
}

interface ChatMessage {
  id: string;
  senderId: string;
  receiverId: string;
  content: string;
  timestamp: Date;
  read: boolean;
  type: 'text' | 'image' | 'file';
}

const sampleUsers: ChatUser[] = [
  {
    id: '1',
    name: 'Dr. Priya Sharma',
    status: 'online',
    unreadCount: 2
  },
  {
    id: '2',
    name: 'Rohit Kumar',
    status: 'away',
    lastSeen: new Date(Date.now() - 3600000),
    unreadCount: 0
  },
  {
    id: '3',
    name: 'Anjali Singh',
    status: 'offline',
    lastSeen: new Date(Date.now() - 86400000),
    unreadCount: 1
  }
];

const sampleMessages: ChatMessage[] = [
  {
    id: '1',
    senderId: '1',
    receiverId: 'current-user',
    content: 'Hi! I saw your blog post about blood donation. Very informative!',
    timestamp: new Date(Date.now() - 1800000),
    read: false,
    type: 'text'
  },
  {
    id: '2',
    senderId: 'current-user',
    receiverId: '1',
    content: 'Thank you! I\'m glad you found it helpful. Do you have any questions about the donation process?',
    timestamp: new Date(Date.now() - 1200000),
    read: true,
    type: 'text'
  }
];

export const UserChat = () => {
  const [users, setUsers] = useState<ChatUser[]>(sampleUsers);
  const [messages, setMessages] = useState<ChatMessage[]>(sampleMessages);
  const [selectedUser, setSelectedUser] = useState<ChatUser | null>(null);
  const [newMessage, setNewMessage] = useState("");
  const [searchUser, setSearchUser] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const filteredUsers = users.filter(user => 
    user.name.toLowerCase().includes(searchUser.toLowerCase())
  );

  const currentUserMessages = selectedUser 
    ? messages.filter(msg => 
        (msg.senderId === selectedUser.id && msg.receiverId === 'current-user') ||
        (msg.senderId === 'current-user' && msg.receiverId === selectedUser.id)
      ).sort((a, b) => a.timestamp.getTime() - b.timestamp.getTime())
    : [];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [currentUserMessages]);

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedUser) return;

    const message: ChatMessage = {
      id: Date.now().toString(),
      senderId: 'current-user',
      receiverId: selectedUser.id,
      content: newMessage.trim(),
      timestamp: new Date(),
      read: false,
      type: 'text'
    };

    setMessages(prev => [...prev, message]);
    setNewMessage("");
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'online': return 'bg-green-500';
      case 'away': return 'bg-yellow-500';
      case 'offline': return 'bg-gray-400';
      default: return 'bg-gray-400';
    }
  };

  const formatLastSeen = (lastSeen?: Date) => {
    if (!lastSeen) return '';
    const now = new Date();
    const diff = now.getTime() - lastSeen.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold text-gray-900">Community Chat</h1>
        <p className="text-lg text-gray-600 max-w-2xl mx-auto">
          Connect with fellow donors, medical professionals, and health enthusiasts in our community.
        </p>
        
        <Dialog open={isChatOpen} onOpenChange={setIsChatOpen}>
          <DialogTrigger asChild>
            <Button className="bg-red-600 hover:bg-red-700">
              <MessageCircle className="h-4 w-4 mr-2" />
              Start Chatting
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-4xl h-[600px] p-0">
            <div className="flex h-full">
              {/* Users List */}
              <div className="w-1/3 border-r border-gray-200">
                <div className="p-4 border-b border-gray-200">
                  <h3 className="font-semibold text-lg mb-3">Messages</h3>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search users..."
                      value={searchUser}
                      onChange={(e) => setSearchUser(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                
                <ScrollArea className="h-[calc(600px-120px)]">
                  <div className="p-2 space-y-1">
                    {filteredUsers.map(user => (
                      <div
                        key={user.id}
                        onClick={() => setSelectedUser(user)}
                        className={`flex items-center space-x-3 p-3 rounded-lg cursor-pointer transition-colors ${
                          selectedUser?.id === user.id ? 'bg-red-50 border border-red-200' : 'hover:bg-gray-50'
                        }`}
                      >
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={user.avatar} />
                            <AvatarFallback>{user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(user.status)}`} />
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between">
                            <p className="font-medium text-sm truncate">{user.name}</p>
                            {user.unreadCount > 0 && (
                              <Badge className="bg-red-600 text-white text-xs">{user.unreadCount}</Badge>
                            )}
                          </div>
                          <p className="text-xs text-gray-500">
                            {user.status === 'online' ? 'Online' : formatLastSeen(user.lastSeen)}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
              </div>

              {/* Chat Area */}
              <div className="flex-1 flex flex-col">
                {selectedUser ? (
                  <>
                    {/* Chat Header */}
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Avatar className="h-10 w-10">
                            <AvatarImage src={selectedUser.avatar} />
                            <AvatarFallback>{selectedUser.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full border-2 border-white ${getStatusColor(selectedUser.status)}`} />
                        </div>
                        <div>
                          <h4 className="font-medium">{selectedUser.name}</h4>
                          <p className="text-sm text-gray-500">
                            {selectedUser.status === 'online' ? 'Online' : formatLastSeen(selectedUser.lastSeen)}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2">
                        <Button variant="ghost" size="sm">
                          <Phone className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Video className="h-4 w-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <MoreVertical className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Messages */}
                    <ScrollArea className="flex-1 p-4">
                      <div className="space-y-4">
                        {currentUserMessages.map(message => (
                          <div
                            key={message.id}
                            className={`flex ${message.senderId === 'current-user' ? 'justify-end' : 'justify-start'}`}
                          >
                            <div className={`max-w-[70%] rounded-lg px-4 py-2 ${
                              message.senderId === 'current-user'
                                ? 'bg-red-600 text-white'
                                : 'bg-gray-100 text-gray-900'
                            }`}>
                              <p className="text-sm">{message.content}</p>
                              <p className={`text-xs mt-1 ${
                                message.senderId === 'current-user' ? 'text-red-100' : 'text-gray-500'
                              }`}>
                                {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                              </p>
                            </div>
                          </div>
                        ))}
                        <div ref={messagesEndRef} />
                      </div>
                    </ScrollArea>

                    {/* Message Input */}
                    <div className="p-4 border-t border-gray-200">
                      <div className="flex space-x-2">
                        <Input
                          value={newMessage}
                          onChange={(e) => setNewMessage(e.target.value)}
                          onKeyPress={handleKeyPress}
                          placeholder="Type your message..."
                          className="flex-1"
                        />
                        <Button onClick={handleSendMessage} className="bg-red-600 hover:bg-red-700">
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </>
                ) : (
                  <div className="flex-1 flex items-center justify-center">
                    <div className="text-center text-gray-500">
                      <Users className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                      <p>Select a user to start chatting</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Community Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-600">124</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Active Members</p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-600">45</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Online Now</p>
          </CardContent>
        </Card>
        
        <Card className="text-center">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-red-600">892</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600">Messages Today</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};
