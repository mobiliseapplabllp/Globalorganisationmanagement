import { useState } from 'react';
import { Search, Sparkles, TrendingUp, Clock, Star } from 'lucide-react';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { Popover, PopoverContent, PopoverTrigger } from './ui/popover';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface AISmartSearchProps {
  onSearch: (term: string) => void;
  placeholder?: string;
}

export function AISmartSearch({ onSearch, placeholder = 'Search...' }: AISmartSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const suggestions = [
    { type: 'recent', icon: Clock, text: 'Organizations created this month', query: 'created:thismonth' },
    { type: 'trending', icon: TrendingUp, text: 'Active profit centers', query: 'status:active type:profit-center' },
    { type: 'ai', icon: Sparkles, text: 'Data quality issues', query: 'quality:low' },
    { type: 'popular', icon: Star, text: 'UK operations', query: 'country:UK' },
  ];

  const handleSuggestionClick = (query: string) => {
    setSearchTerm(query);
    onSearch(query);
    setShowSuggestions(false);
  };

  return (
    <div className="relative flex-1 max-w-md">
      <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400 z-10" />
      <Popover open={showSuggestions} onOpenChange={setShowSuggestions}>
        <PopoverTrigger asChild>
          <div className="relative">
            <Input
              placeholder={placeholder}
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                onSearch(e.target.value);
              }}
              onFocus={() => setShowSuggestions(true)}
              className="pl-9 pr-10 bg-white border-neutral-300"
            />
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="absolute right-0 top-0 h-full px-3 hover:bg-transparent"
              onClick={() => setShowSuggestions(!showSuggestions)}
            >
              <Sparkles className="h-4 w-4 text-purple-600" />
            </Button>
          </div>
        </PopoverTrigger>
        <PopoverContent className="w-96 p-0" align="start">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 border-b p-3">
            <h4 className="text-sm text-purple-900 flex items-center gap-2">
              <Sparkles className="h-4 w-4" />
              AI Smart Suggestions
            </h4>
            <p className="text-xs text-purple-700 mt-1">
              Click any suggestion to search instantly
            </p>
          </div>
          <ScrollArea className="max-h-64">
            <div className="p-2 space-y-1">
              {suggestions.map((suggestion, index) => {
                const Icon = suggestion.icon;
                return (
                  <button
                    key={index}
                    onClick={() => handleSuggestionClick(suggestion.query)}
                    className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-neutral-100 transition-colors text-left"
                  >
                    <div className={`p-2 rounded-lg ${
                      suggestion.type === 'ai' ? 'bg-purple-100' :
                      suggestion.type === 'trending' ? 'bg-green-100' :
                      suggestion.type === 'recent' ? 'bg-blue-100' :
                      'bg-yellow-100'
                    }`}>
                      <Icon className={`h-4 w-4 ${
                        suggestion.type === 'ai' ? 'text-purple-600' :
                        suggestion.type === 'trending' ? 'text-green-600' :
                        suggestion.type === 'recent' ? 'text-blue-600' :
                        'text-yellow-600'
                      }`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm text-neutral-900">{suggestion.text}</p>
                      <p className="text-xs text-neutral-500 truncate">{suggestion.query}</p>
                    </div>
                    <Badge variant="outline" className="text-xs">
                      {suggestion.type}
                    </Badge>
                  </button>
                );
              })}
            </div>
          </ScrollArea>
        </PopoverContent>
      </Popover>
    </div>
  );
}
