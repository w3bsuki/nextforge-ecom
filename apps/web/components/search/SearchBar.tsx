import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Search } from 'lucide-react';

interface SearchBarProps {
  className?: string;
}

export function SearchBar({ className }: SearchBarProps) {
  return (
    <div className={`flex w-full gap-2 ${className}`}>
      <div className="relative flex-1">
        <Search className="-translate-y-1/2 absolute top-1/2 left-3 h-4 w-4 text-muted-foreground" />
        <Input
          type="search"
          placeholder="Search for clothes, brands, or sellers..."
          className="pl-10"
        />
      </div>

      <Select defaultValue="all">
        <SelectTrigger className="w-[180px]">
          <SelectValue placeholder="Category" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="all">All Categories</SelectItem>
          <SelectItem value="tops">Tops</SelectItem>
          <SelectItem value="bottoms">Bottoms</SelectItem>
          <SelectItem value="dresses">Dresses</SelectItem>
          <SelectItem value="outerwear">Outerwear</SelectItem>
          <SelectItem value="shoes">Shoes</SelectItem>
          <SelectItem value="accessories">Accessories</SelectItem>
        </SelectContent>
      </Select>

      <Button type="submit" size="icon">
        <Search className="h-4 w-4" />
        <span className="sr-only">Search</span>
      </Button>
    </div>
  );
}
