import React from 'react';
import { useParams } from 'react-router-dom';
import { AdminLayout } from '@/components/layout/AdminLayout';
import { useGameAnalytics } from '@/lib/hooks/useGameAnalytics';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell } from '@/components/ui/Table';
import { getGameByName } from '@/games/games.config';
import { formatNumber, formatDate } from '@/lib/utils';
import { TrendingUp, Users, Target, Clock } from 'lucide-react';

interface GameAdminPanelProps {
  gameName?: string;
}

export const GameAdminPanel: React.FC<GameAdminPanelProps> = ({ gameName: propGameName }) => {
  const params = useParams();
  const gameName = propGameName || params.gameName || '';
  const game = getGameByName(gameName);
  const { data: analytics, isLoading, error } = useGameAnalytics(gameName);

  if (isLoading) {
    return (
      <AdminLayout>
        <div className="flex items-center justify-center h-64">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
        </div>
      </AdminLayout>
    );
  }

  if (error || !analytics || !game) {
    return (
      <AdminLayout>
        <div className="text-center py-12">
          <p className="text-red-600">Failed to load analytics</p>
        </div>
      </AdminLayout>
    );
  }

  return (
    <AdminLayout>
      <div className="space-y-8">
        {/* Game Header */}
        <div className="flex items-center gap-4">
          <div className="text-6xl">{game.thumbnail}</div>
          <div>
            <h2 className="text-3xl font-bold text-gray-900">{game.displayName}</h2>
            <p className="text-gray-600">{game.description}</p>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Total Plays</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(analytics.totalPlays)}
                  </p>
                </div>
                <TrendingUp className="w-8 h-8 text-blue-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Unique Players</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(analytics.uniquePlayers)}
                  </p>
                </div>
                <Users className="w-8 h-8 text-green-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Avg. Score</p>
                  <p className="text-2xl font-bold text-gray-900">
                    {formatNumber(analytics.averageScore)}
                  </p>
                </div>
                <Target className="w-8 h-8 text-purple-500" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600">Completion Rate</p>
                  <p className="text-2xl font-bold text-gray-900">{analytics.completionRate}%</p>
                </div>
                <Clock className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Detailed Analytics */}
        <Tabs defaultValue="overview">
          <TabsList>
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="players">Top Players</TabsTrigger>
            <TabsTrigger value="activity">Daily Activity</TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <Card>
              <CardHeader>
                <CardTitle>Performance Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-blue-50 rounded-lg">
                      <p className="text-sm text-gray-600">Average Time Spent</p>
                      <p className="text-xl font-bold text-blue-700">
                        {Math.floor(analytics.averageTimeSpent / 60)}m {analytics.averageTimeSpent % 60}s
                      </p>
                    </div>
                    <div className="p-4 bg-green-50 rounded-lg">
                      <p className="text-sm text-gray-600">Completion Rate</p>
                      <p className="text-xl font-bold text-green-700">{analytics.completionRate}%</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="players">
            <Card>
              <CardHeader>
                <CardTitle>Top Scorers</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Rank</TableHead>
                      <TableHead>Username</TableHead>
                      <TableHead>Score</TableHead>
                      <TableHead>Date</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analytics.topScores.map((player, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">#{index + 1}</TableCell>
                        <TableCell>{player.username}</TableCell>
                        <TableCell className="font-bold text-indigo-600">
                          {formatNumber(player.score)}
                        </TableCell>
                        <TableCell className="text-gray-600">
                          {formatDate(player.date)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="activity">
            <Card>
              <CardHeader>
                <CardTitle>Daily Activity (Last 7 Days)</CardTitle>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Date</TableHead>
                      <TableHead>Plays</TableHead>
                      <TableHead>Trend</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {analytics.dailyPlays.map((day, index) => {
                      const prevPlays = index > 0 ? analytics.dailyPlays[index - 1].plays : day.plays;
                      const trend = day.plays > prevPlays ? 'up' : day.plays < prevPlays ? 'down' : 'same';
                      return (
                        <TableRow key={day.date}>
                          <TableCell className="font-medium">{formatDate(day.date)}</TableCell>
                          <TableCell className="text-lg font-bold">{formatNumber(day.plays)}</TableCell>
                          <TableCell>
                            {trend === 'up' && <span className="text-green-600">↑ Growing</span>}
                            {trend === 'down' && <span className="text-red-600">↓ Declining</span>}
                            {trend === 'same' && <span className="text-gray-600">→ Stable</span>}
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </AdminLayout>
  );
};

