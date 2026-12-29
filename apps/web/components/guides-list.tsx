import Link from "next/link"
import { IconArrowRight } from "@tabler/icons-react"

import { Badge } from "@workspace/ui/components/badge"
import {
  Item,
  ItemActions,
  ItemContent,
  ItemDescription,
  ItemGroup,
  ItemMedia,
  ItemTitle,
} from "@workspace/ui/components/item"
import { formatPostDate, allPosts } from "@/lib/posts"

/** Guides and FAQ, newest first. */
export function GuidesList() {
  return (
    <ItemGroup className="gap-2">
      {allPosts.map((post) => (
        <Item
          key={`${post.href}#${post.title}`}
          variant="outline"
          size="sm"
          className="bg-card/50 hover:border-primary/40"
          render={<Link href={post.href} />}
        >
          <ItemMedia className="size-9 rounded-lg border border-primary/20 bg-primary/10 text-primary">
            <post.icon className="size-4" />
          </ItemMedia>
          <ItemContent className="min-w-0">
            <ItemTitle className="font-heading">{post.title}</ItemTitle>
            <ItemDescription className="line-clamp-2">
              {post.description}
            </ItemDescription>
            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-xs text-muted-foreground">
              <time dateTime={post.date}>{formatPostDate(post.date)}</time>
              {post.pages ? (
                <span>
                  · {post.pages} {post.pages === 1 ? "page" : "pages"}
                </span>
              ) : null}
              {post.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="border-border/60 text-[11px] text-muted-foreground"
                >
                  {tag}
                </Badge>
              ))}
            </div>
          </ItemContent>
          <ItemActions>
            <IconArrowRight className="size-4 text-muted-foreground transition-transform group-hover/item:translate-x-0.5 group-hover/item:text-primary" />
          </ItemActions>
        </Item>
      ))}
    </ItemGroup>
  )
}
