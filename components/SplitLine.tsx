import type { ElementType } from "react";

type Props = {
  /**
   * Author-controlled markup. Entities like `&nbsp;` are honoured; this never
   * carries user input, so there is nothing here to sanitise against.
   */
  html: string;
  as?: ElementType;
  className?: string;
} & Record<`data-${string}`, string | undefined>;

/**
 * A line of text that GSAP's SplitText is allowed to rewrite.
 *
 * SplitText replaces the element's innerHTML, which destroys the text node
 * React created for the heading. React's fiber still points at that node, so
 * when the page unmounts it calls `removeChild` with a node that is no longer
 * a child of anything and throws NotFoundError — which took down every
 * client-side navigation away from a page with a split headline.
 *
 * Reverting the split does not help: SplitText restores the markup by writing
 * innerHTML again, producing a *new* text node that React has never seen.
 *
 * Handing the text over as innerHTML is the fix. React creates no child fiber
 * for it, treats the subtree as opaque, and on unmount removes only this
 * element — which is always genuinely its parent's child.
 */
export default function SplitLine({ html, as: Tag = "span", className, ...rest }: Props) {
  return <Tag {...rest} className={className} dangerouslySetInnerHTML={{ __html: html }} />;
}
