import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Globe, Settings } from 'lucide-react';
import { Button } from './ui/button';
import { Switch } from './ui/switch';
import { Badge } from './ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from './ui/table';
import { 
  Dialog, 
  DialogContent, 
  DialogHeader, 
  DialogTitle, 
  DialogTrigger 
} from './ui/dialog';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { useToast } from '../hooks/use-toast';
import { Toaster } from './ui/toaster';
import { mockWebsites } from '../data/mockData';

const WebsiteControlPanel = () => {
  const [websites, setWebsites] = useState([]);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editingWebsite, setEditingWebsite] = useState(null);
  const [newWebsite, setNewWebsite] = useState({ name: '', url: '', enabled: true });
  const { toast } = useToast();

  useEffect(() => {
    // Load mock data
    setWebsites(mockWebsites);
  }, []);

  const handleToggleStatus = (id, enabled) => {
    setWebsites(prev => prev.map(website => 
      website.id === id ? { ...website, enabled } : website
    ));
    toast({
      title: enabled ? "Website Enabled" : "Website Disabled",
      description: `Access control has been ${enabled ? 'enabled' : 'disabled'} for the website.`,
    });
  };

  const handleAddWebsite = () => {
    if (!newWebsite.name || !newWebsite.url) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    const website = {
      id: Date.now().toString(),
      name: newWebsite.name,
      url: newWebsite.url,
      enabled: newWebsite.enabled,
      lastUpdated: new Date().toISOString().split('T')[0]
    };

    setWebsites(prev => [...prev, website]);
    setNewWebsite({ name: '', url: '', enabled: true });
    setIsAddModalOpen(false);
    toast({
      title: "Website Added",
      description: "New website has been successfully added to the control panel.",
    });
  };

  const handleEditWebsite = () => {
    if (!editingWebsite.name || !editingWebsite.url) {
      toast({
        title: "Error",
        description: "Please fill in all fields.",
        variant: "destructive",
      });
      return;
    }

    setWebsites(prev => prev.map(website => 
      website.id === editingWebsite.id 
        ? { ...editingWebsite, lastUpdated: new Date().toISOString().split('T')[0] }
        : website
    ));
    setIsEditModalOpen(false);
    setEditingWebsite(null);
    toast({
      title: "Website Updated",
      description: "Website details have been successfully updated.",
    });
  };

  const handleDeleteWebsite = (id) => {
    setWebsites(prev => prev.filter(website => website.id !== id));
    toast({
      title: "Website Deleted",
      description: "Website has been removed from the control panel.",
    });
  };

  const openEditModal = (website) => {
    setEditingWebsite({ ...website });
    setIsEditModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-600 rounded-lg">
              <Settings className="h-6 w-6" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-white">Website Control Panel</h1>
              <p className="text-gray-400 mt-1">Manage access control for all your websites</p>
            </div>
          </div>
          
          <Dialog open={isAddModalOpen} onOpenChange={setIsAddModalOpen}>
            <DialogTrigger asChild>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white">
                <Plus className="h-4 w-4 mr-2" />
                Add Website
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-gray-900 border-gray-800">
              <DialogHeader>
                <DialogTitle className="text-white">Add New Website</DialogTitle>
              </DialogHeader>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="name" className="text-gray-300">Website Name</Label>
                  <Input
                    id="name"
                    value={newWebsite.name}
                    onChange={(e) => setNewWebsite(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter website name"
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="url" className="text-gray-300">Website URL</Label>
                  <Input
                    id="url"
                    value={newWebsite.url}
                    onChange={(e) => setNewWebsite(prev => ({ ...prev, url: e.target.value }))}
                    placeholder="https://example.com"
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <Switch
                    checked={newWebsite.enabled}
                    onCheckedChange={(enabled) => setNewWebsite(prev => ({ ...prev, enabled }))}
                  />
                  <Label className="text-gray-300">Enable access control</Label>
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setIsAddModalOpen(false)}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleAddWebsite} className="bg-blue-600 hover:bg-blue-700">
                    Add Website
                  </Button>
                </div>
              </div>
            </DialogContent>
          </Dialog>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Total Websites</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-white">{websites.length}</div>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Enabled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-500">
                {websites.filter(w => w.enabled).length}
              </div>
            </CardContent>
          </Card>
          <Card className="bg-gray-900 border-gray-800">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-gray-400">Disabled</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-500">
                {websites.filter(w => !w.enabled).length}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Websites Table */}
        <Card className="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle className="text-xl text-white flex items-center">
              <Globe className="h-5 w-5 mr-2" />
              Managed Websites
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow className="border-gray-800 hover:bg-gray-850">
                  <TableHead className="text-gray-400">Website Name</TableHead>
                  <TableHead className="text-gray-400">URL</TableHead>
                  <TableHead className="text-gray-400">Status</TableHead>
                  <TableHead className="text-gray-400">Last Updated</TableHead>
                  <TableHead className="text-gray-400 text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {websites.map((website) => (
                  <TableRow key={website.id} className="border-gray-800 hover:bg-gray-850/50">
                    <TableCell className="text-white font-medium">{website.name}</TableCell>
                    <TableCell className="text-blue-400">{website.url}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-3">
                        <Switch
                          checked={website.enabled}
                          onCheckedChange={(enabled) => handleToggleStatus(website.id, enabled)}
                        />
                        <Badge 
                          variant={website.enabled ? "default" : "secondary"}
                          className={website.enabled ? "bg-green-600 text-white" : "bg-red-600 text-white"}
                        >
                          {website.enabled ? 'Enabled' : 'Disabled'}
                        </Badge>
                      </div>
                    </TableCell>
                    <TableCell className="text-gray-400">{website.lastUpdated}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end space-x-2">
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => openEditModal(website)}
                          className="border-gray-700 text-gray-300 hover:bg-gray-800"
                        >
                          <Edit className="h-3 w-3" />
                        </Button>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => handleDeleteWebsite(website.id)}
                          className="border-red-800 text-red-400 hover:bg-red-900/20"
                        >
                          <Trash2 className="h-3 w-3" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Edit Modal */}
        <Dialog open={isEditModalOpen} onOpenChange={setIsEditModalOpen}>
          <DialogContent className="bg-gray-900 border-gray-800">
            <DialogHeader>
              <DialogTitle className="text-white">Edit Website</DialogTitle>
            </DialogHeader>
            {editingWebsite && (
              <div className="space-y-4">
                <div>
                  <Label htmlFor="edit-name" className="text-gray-300">Website Name</Label>
                  <Input
                    id="edit-name"
                    value={editingWebsite.name}
                    onChange={(e) => setEditingWebsite(prev => ({ ...prev, name: e.target.value }))}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
                <div>
                  <Label htmlFor="edit-url" className="text-gray-300">Website URL</Label>
                  <Input
                    id="edit-url"
                    value={editingWebsite.url}
                    onChange={(e) => setEditingWebsite(prev => ({ ...prev, url: e.target.value }))}
                    className="bg-gray-800 border-gray-700 text-white"
                  />
                </div>
                <div className="flex items-center space-x-3">
                  <Switch
                    checked={editingWebsite.enabled}
                    onCheckedChange={(enabled) => setEditingWebsite(prev => ({ ...prev, enabled }))}
                  />
                  <Label className="text-gray-300">Enable access control</Label>
                </div>
                <div className="flex justify-end space-x-2 pt-4">
                  <Button 
                    variant="outline" 
                    onClick={() => setIsEditModalOpen(false)}
                    className="border-gray-700 text-gray-300 hover:bg-gray-800"
                  >
                    Cancel
                  </Button>
                  <Button onClick={handleEditWebsite} className="bg-blue-600 hover:bg-blue-700">
                    Save Changes
                  </Button>
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
      <Toaster />
    </div>
  );
};

export default WebsiteControlPanel;