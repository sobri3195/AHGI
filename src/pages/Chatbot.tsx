import React, { useState, useEffect, useRef } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  MessageSquare,
  Send,
  Users,
  Settings,
  Bot,
  Plus,
  Trash2,
  Edit,
  Search,
  Filter,
  Download,
  Upload,
  UserPlus,
  Crown,
  Shield,
  Clock,
  CheckCircle,
  AlertCircle,
} from "lucide-react";
import { toast } from "@/hooks/use-toast";

interface Message {
  id: string;
  sender: "user" | "bot";
  content: string;
  timestamp: Date;
  read: boolean;
}

interface ChatSession {
  id: string;
  userId: string;
  userName: string;
  lastMessage: string;
  lastMessageTime: Date;
  unreadCount: number;
  status: "active" | "resolved" | "waiting";
  tags: string[];
}

interface CommunityMember {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: "member" | "moderator" | "admin";
  joinDate: Date;
  status: "active" | "inactive" | "banned";
  contributions: number;
}

interface BotSetting {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  value?: string | number;
}

export default function Chatbot() {
  const [activeTab, setActiveTab] = useState("conversations");
  
  // Conversations state
  const [chatSessions, setChatSessions] = useState<ChatSession[]>([
    {
      id: "chat-001",
      userId: "user-001",
      userName: "Ahmad Rizki",
      lastMessage: "Terima kasih atas bantuannya!",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 5),
      unreadCount: 0,
      status: "resolved",
      tags: ["consultation", "tb-symptoms"],
    },
    {
      id: "chat-002",
      userId: "user-002",
      userName: "Siti Nurhaliza",
      lastMessage: "Kapan saya harus minum obat berikutnya?",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 2),
      unreadCount: 2,
      status: "waiting",
      tags: ["medication", "reminder"],
    },
    {
      id: "chat-003",
      userId: "user-003",
      userName: "Budi Santoso",
      lastMessage: "Apakah saya perlu screening ulang?",
      lastMessageTime: new Date(Date.now() - 1000 * 60 * 30),
      unreadCount: 1,
      status: "active",
      tags: ["screening", "follow-up"],
    },
  ]);

  const [selectedChat, setSelectedChat] = useState<ChatSession | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [newMessage, setNewMessage] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Community state
  const [communityMembers, setCommunityMembers] = useState<CommunityMember[]>([
    {
      id: "member-001",
      name: "Ahmad Rizki",
      email: "ahmad@example.com",
      phone: "+62812345671",
      role: "admin",
      joinDate: new Date(2024, 0, 15),
      status: "active",
      contributions: 124,
    },
    {
      id: "member-002",
      name: "Siti Nurhaliza",
      email: "siti@example.com",
      phone: "+62812345672",
      role: "moderator",
      joinDate: new Date(2024, 1, 20),
      status: "active",
      contributions: 87,
    },
    {
      id: "member-003",
      name: "Budi Santoso",
      email: "budi@example.com",
      phone: "+62812345673",
      role: "member",
      joinDate: new Date(2024, 2, 10),
      status: "active",
      contributions: 42,
    },
  ]);

  const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
  const [showEditMemberDialog, setShowEditMemberDialog] = useState(false);
  const [editingMember, setEditingMember] = useState<CommunityMember | null>(null);
  const [newMember, setNewMember] = useState({
    name: "",
    email: "",
    phone: "",
    role: "member" as "member" | "moderator" | "admin",
  });

  // Bot Settings state
  const [botSettings, setBotSettings] = useState<BotSetting[]>([
    {
      id: "setting-001",
      name: "Auto Reply",
      description: "Automatically reply to common questions",
      enabled: true,
    },
    {
      id: "setting-002",
      name: "Response Time",
      description: "Average response time in seconds",
      enabled: true,
      value: 2,
    },
    {
      id: "setting-003",
      name: "Language Detection",
      description: "Automatically detect user language",
      enabled: true,
    },
    {
      id: "setting-004",
      name: "Sentiment Analysis",
      description: "Analyze user sentiment for priority routing",
      enabled: false,
    },
  ]);

  const [showBotSettingDialog, setShowBotSettingDialog] = useState(false);
  const [editingBotSetting, setEditingBotSetting] = useState<BotSetting | null>(null);

  // Load messages when chat is selected
  useEffect(() => {
    if (selectedChat) {
      // Simulate loading messages
      setMessages([
        {
          id: "msg-001",
          sender: "user",
          content: "Halo, saya butuh bantuan tentang TB screening",
          timestamp: new Date(Date.now() - 1000 * 60 * 10),
          read: true,
        },
        {
          id: "msg-002",
          sender: "bot",
          content: "Halo! Saya AHGI Bot. Saya siap membantu Anda dengan screening TB. Apa yang ingin Anda ketahui?",
          timestamp: new Date(Date.now() - 1000 * 60 * 9),
          read: true,
        },
        {
          id: "msg-003",
          sender: "user",
          content: "Bagaimana cara melakukan AI Cough Analyzer?",
          timestamp: new Date(Date.now() - 1000 * 60 * 8),
          read: true,
        },
        {
          id: "msg-004",
          sender: "bot",
          content: "Untuk menggunakan AI Cough Analyzer:\n1. Buka aplikasi AHGI\n2. Pilih 'AI Screening' tab\n3. Tap 'AI Cough Analyzer'\n4. Rekam suara batuk Anda selama 10 detik\n5. AI akan menganalisis dan memberikan hasil\n\nApakah Anda sudah mencoba?",
          timestamp: new Date(Date.now() - 1000 * 60 * 7),
          read: true,
        },
      ]);
    }
  }, [selectedChat]);

  // Scroll to bottom when messages change
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // Conversation handlers
  const handleSelectChat = (chat: ChatSession) => {
    setSelectedChat(chat);
    // Mark as read
    setChatSessions(prev =>
      prev.map(c => (c.id === chat.id ? { ...c, unreadCount: 0 } : c))
    );
  };

  const handleSendMessage = () => {
    if (!newMessage.trim() || !selectedChat) return;

    const message: Message = {
      id: `msg-${Date.now()}`,
      sender: "bot",
      content: newMessage,
      timestamp: new Date(),
      read: false,
    };

    setMessages(prev => [...prev, message]);
    setNewMessage("");

    // Update chat session
    setChatSessions(prev =>
      prev.map(c =>
        c.id === selectedChat.id
          ? { ...c, lastMessage: newMessage, lastMessageTime: new Date() }
          : c
      )
    );

    toast({
      title: "Pesan Terkirim",
      description: "Pesan berhasil dikirim ke pengguna.",
    });
  };

  const handleResolveChat = () => {
    if (!selectedChat) return;

    setChatSessions(prev =>
      prev.map(c => (c.id === selectedChat.id ? { ...c, status: "resolved" } : c))
    );

    toast({
      title: "Chat Diselesaikan",
      description: `Chat dengan ${selectedChat.userName} telah diselesaikan.`,
    });
  };

  const handleExportChats = () => {
    // Create CSV content
    const csvContent = chatSessions
      .map(c => `${c.id},${c.userName},${c.lastMessage},${c.status}`)
      .join("\n");

    const blob = new Blob([`ID,User,Last Message,Status\n${csvContent}`], {
      type: "text/csv",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "ahgi_chats.csv";
    link.click();

    toast({
      title: "Export Berhasil",
      description: "Chat history berhasil diexport.",
    });
  };

  // Community handlers
  const handleAddMember = () => {
    if (!newMember.name || !newMember.email) {
      toast({
        title: "Error",
        description: "Nama dan email harus diisi.",
        variant: "destructive",
      });
      return;
    }

    const member: CommunityMember = {
      id: `member-${Date.now()}`,
      ...newMember,
      joinDate: new Date(),
      status: "active",
      contributions: 0,
    };

    setCommunityMembers(prev => [...prev, member]);
    setShowAddMemberDialog(false);
    setNewMember({ name: "", email: "", phone: "", role: "member" });

    toast({
      title: "Member Ditambahkan",
      description: `${member.name} berhasil ditambahkan ke komunitas.`,
    });
  };

  const handleEditMember = () => {
    if (!editingMember || !newMember.name || !newMember.email) return;

    setCommunityMembers(prev =>
      prev.map(m =>
        m.id === editingMember.id
          ? { ...m, ...newMember }
          : m
      )
    );

    setShowEditMemberDialog(false);
    setEditingMember(null);
    setNewMember({ name: "", email: "", phone: "", role: "member" });

    toast({
      title: "Member Diperbarui",
      description: "Informasi member berhasil diperbarui.",
    });
  };

  const handleDeleteMember = (memberId: string) => {
    setCommunityMembers(prev => prev.filter(m => m.id !== memberId));
    toast({
      title: "Member Dihapus",
      description: "Member berhasil dihapus dari komunitas.",
      variant: "destructive",
    });
  };

  const handleEditMemberClick = (member: CommunityMember) => {
    setEditingMember(member);
    setNewMember({
      name: member.name,
      email: member.email,
      phone: member.phone,
      role: member.role,
    });
    setShowEditMemberDialog(true);
  };

  // Bot Settings handlers
  const handleToggleBotSetting = (settingId: string) => {
    setBotSettings(prev =>
      prev.map(s => (s.id === settingId ? { ...s, enabled: !s.enabled } : s))
    );

    toast({
      title: "Pengaturan Diperbarui",
      description: "Pengaturan bot berhasil diperbarui.",
    });
  };

  const filteredChats = chatSessions.filter(chat =>
    chat.userName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    chat.lastMessage.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getRoleIcon = (role: string) => {
    switch (role) {
      case "admin":
        return <Crown className="h-4 w-4 text-yellow-500" />;
      case "moderator":
        return <Shield className="h-4 w-4 text-blue-500" />;
      default:
        return <Users className="h-4 w-4 text-gray-500" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants: { [key: string]: "default" | "secondary" | "destructive" } = {
      active: "default",
      resolved: "secondary",
      waiting: "destructive",
    };
    return <Badge variant={variants[status] || "default"}>{status}</Badge>;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Chatbot & Community</h1>
          <p className="mt-1 text-muted-foreground">
            Manage conversations, community members, and bot settings
          </p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2" onClick={handleExportChats}>
            <Download className="h-4 w-4" />
            Export Chats
          </Button>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="conversations" className="gap-2">
            <MessageSquare className="h-4 w-4" />
            Conversations
          </TabsTrigger>
          <TabsTrigger value="community" className="gap-2">
            <Users className="h-4 w-4" />
            Community
          </TabsTrigger>
          <TabsTrigger value="bot-settings" className="gap-2">
            <Settings className="h-4 w-4" />
            Bot Settings
          </TabsTrigger>
        </TabsList>

        {/* Conversations Tab */}
        <TabsContent value="conversations" className="space-y-4">
          <div className="grid grid-cols-3 gap-4">
            {/* Chat List */}
            <Card className="col-span-1 p-4">
              <div className="mb-4">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                  <Input
                    placeholder="Search conversations..."
                    className="pl-10"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-2">
                {filteredChats.map((chat) => (
                  <div
                    key={chat.id}
                    className={`cursor-pointer rounded-lg border p-3 transition-colors hover:bg-accent ${
                      selectedChat?.id === chat.id ? "bg-accent" : ""
                    }`}
                    onClick={() => handleSelectChat(chat)}
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold">{chat.userName}</p>
                          {chat.unreadCount > 0 && (
                            <Badge variant="destructive" className="h-5 w-5 rounded-full p-0 text-xs">
                              {chat.unreadCount}
                            </Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground truncate">
                          {chat.lastMessage}
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          {chat.lastMessageTime.toLocaleTimeString("id-ID", {
                            hour: "2-digit",
                            minute: "2-digit",
                          })}
                        </p>
                      </div>
                      {getStatusBadge(chat.status)}
                    </div>
                  </div>
                ))}
              </div>
            </Card>

            {/* Chat Messages */}
            <Card className="col-span-2 p-4">
              {selectedChat ? (
                <>
                  {/* Chat Header */}
                  <div className="mb-4 flex items-center justify-between border-b pb-3">
                    <div>
                      <h3 className="font-semibold">{selectedChat.userName}</h3>
                      <p className="text-sm text-muted-foreground">
                        {selectedChat.status} conversation
                      </p>
                    </div>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={handleResolveChat}
                      disabled={selectedChat.status === "resolved"}
                    >
                      {selectedChat.status === "resolved" ? (
                        <CheckCircle className="h-4 w-4 mr-2" />
                      ) : (
                        <AlertCircle className="h-4 w-4 mr-2" />
                      )}
                      {selectedChat.status === "resolved" ? "Resolved" : "Mark as Resolved"}
                    </Button>
                  </div>

                  {/* Messages */}
                  <div className="h-[400px] overflow-y-auto space-y-4 mb-4">
                    {messages.map((message) => (
                      <div
                        key={message.id}
                        className={`flex ${
                          message.sender === "bot" ? "justify-end" : "justify-start"
                        }`}
                      >
                        <div
                          className={`max-w-[70%] rounded-lg p-3 ${
                            message.sender === "bot"
                              ? "bg-primary text-primary-foreground"
                              : "bg-accent"
                          }`}
                        >
                          <p className="whitespace-pre-wrap">{message.content}</p>
                          <p
                            className={`text-xs mt-1 ${
                              message.sender === "bot"
                                ? "text-primary-foreground/70"
                                : "text-muted-foreground"
                            }`}
                          >
                            {message.timestamp.toLocaleTimeString("id-ID", {
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </p>
                        </div>
                      </div>
                    ))}
                    <div ref={messagesEndRef} />
                  </div>

                  {/* Message Input */}
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={newMessage}
                      onChange={(e) => setNewMessage(e.target.value)}
                      onKeyPress={(e) => e.key === "Enter" && handleSendMessage()}
                    />
                    <Button onClick={handleSendMessage}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </>
              ) : (
                <div className="flex h-full items-center justify-center text-muted-foreground">
                  <div className="text-center">
                    <MessageSquare className="h-12 w-12 mx-auto mb-4 opacity-50" />
                    <p>Select a conversation to start</p>
                  </div>
                </div>
              )}
            </Card>
          </div>
        </TabsContent>

        {/* Community Tab */}
        <TabsContent value="community" className="space-y-4">
          <Card className="p-6">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="text-lg font-semibold">Community Members</h3>
              <Button
                className="gap-2 bg-ahgi-teal hover:bg-ahgi-teal/90"
                onClick={() => setShowAddMemberDialog(true)}
              >
                <UserPlus className="h-4 w-4" />
                Add Member
              </Button>
            </div>

            <div className="space-y-3">
              {communityMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10">
                      <Users className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <p className="font-semibold">{member.name}</p>
                        {getRoleIcon(member.role)}
                        <Badge variant="outline">{member.role}</Badge>
                      </div>
                      <p className="text-sm text-muted-foreground">{member.email}</p>
                      <p className="text-xs text-muted-foreground">
                        Joined: {member.joinDate.toLocaleDateString("id-ID")} •{" "}
                        {member.contributions} contributions
                      </p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleEditMemberClick(member)}
                    >
                      <Edit className="h-4 w-4" />
                    </Button>
                    <Button
                      variant="destructive"
                      size="sm"
                      onClick={() => handleDeleteMember(member.id)}
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        {/* Bot Settings Tab */}
        <TabsContent value="bot-settings" className="space-y-4">
          <Card className="p-6">
            <h3 className="mb-4 text-lg font-semibold">AI Bot Configuration</h3>
            <div className="space-y-4">
              {botSettings.map((setting) => (
                <div
                  key={setting.id}
                  className="flex items-center justify-between rounded-lg border p-4"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Bot className="h-5 w-5 text-primary" />
                      <p className="font-semibold">{setting.name}</p>
                    </div>
                    <p className="text-sm text-muted-foreground">{setting.description}</p>
                    {setting.value !== undefined && (
                      <p className="text-sm mt-1">
                        <span className="font-medium">Value:</span> {setting.value}
                      </p>
                    )}
                  </div>
                  <Button
                    variant={setting.enabled ? "default" : "outline"}
                    onClick={() => handleToggleBotSetting(setting.id)}
                  >
                    {setting.enabled ? "Enabled" : "Disabled"}
                  </Button>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Add Member Dialog */}
      <Dialog open={showAddMemberDialog} onOpenChange={setShowAddMemberDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Community Member</DialogTitle>
            <DialogDescription>
              Tambahkan anggota baru ke komunitas AHGI
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nama</label>
              <Input
                placeholder="Nama lengkap"
                value={newMember.name}
                onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="email@example.com"
                value={newMember.email}
                onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone</label>
              <Input
                placeholder="+62812345678"
                value={newMember.phone}
                onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <Select
                value={newMember.role}
                onValueChange={(value: "member" | "moderator" | "admin") =>
                  setNewMember({ ...newMember, role: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddMemberDialog(false)}>
              Batal
            </Button>
            <Button
              className="bg-ahgi-teal hover:bg-ahgi-teal/90"
              onClick={handleAddMember}
            >
              Tambah Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Member Dialog */}
      <Dialog open={showEditMemberDialog} onOpenChange={setShowEditMemberDialog}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Community Member</DialogTitle>
            <DialogDescription>Update informasi anggota komunitas</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <label className="text-sm font-medium">Nama</label>
              <Input
                placeholder="Nama lengkap"
                value={newMember.name}
                onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Email</label>
              <Input
                type="email"
                placeholder="email@example.com"
                value={newMember.email}
                onChange={(e) => setNewMember({ ...newMember, email: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Phone</label>
              <Input
                placeholder="+62812345678"
                value={newMember.phone}
                onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium">Role</label>
              <Select
                value={newMember.role}
                onValueChange={(value: "member" | "moderator" | "admin") =>
                  setNewMember({ ...newMember, role: value })
                }
              >
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="member">Member</SelectItem>
                  <SelectItem value="moderator">Moderator</SelectItem>
                  <SelectItem value="admin">Admin</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button
              variant="outline"
              onClick={() => {
                setShowEditMemberDialog(false);
                setEditingMember(null);
              }}
            >
              Batal
            </Button>
            <Button
              className="bg-ahgi-teal hover:bg-ahgi-teal/90"
              onClick={handleEditMember}
            >
              Update Member
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
