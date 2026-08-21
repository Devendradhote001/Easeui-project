import { Tooltip, Button } from '@/components';

const TooltipPage = () => {
  return (
    <div className="flex flex-col gap-10 p-10 h-full">
      <div>
        <h1 className="text-3xl font-bold mb-2">Tooltip</h1>
        <p className="text-gray-500">A popup that displays information related to an element when the element receives keyboard focus or the mouse hovers over it.</p>
      </div>

      <div className="flex flex-col gap-8 items-start mt-10">
        <h2 className="text-xl font-semibold border-b pb-2 w-full">Positions</h2>
        <div className="flex gap-16 p-10 justify-center w-full mt-10">
          <Tooltip content="Tooltip on left" position="left">
            <Button variant="outline">Left</Button>
          </Tooltip>

          <Tooltip content="Tooltip on top" position="top">
            <Button variant="outline">Top</Button>
          </Tooltip>

          <Tooltip content="Tooltip on bottom" position="bottom">
            <Button variant="outline">Bottom</Button>
          </Tooltip>

          <Tooltip content="Tooltip on right" position="right">
            <Button variant="outline">Right</Button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
};

export default TooltipPage;
