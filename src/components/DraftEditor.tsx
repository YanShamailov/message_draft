import type {ChangeEvent} from "react";

type DraftEditorProps = {
    textArea: string;
    handleTextChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
    clearDraft: () => void;
}

export default function DraftEditor({ textArea, handleTextChange, clearDraft }: DraftEditorProps ) {

    return (
        <div className="draft-editor">
            <textarea name="textarea-draft-editor" id="textArea" value={textArea} cols={30} rows={10} placeholder="Enter your text..." onChange={handleTextChange}></textarea>
            <p className="count-draft-editor">Sym. {textArea.length}</p>
            <button
                onClick={clearDraft}
            >
                Clear draft
            </button>
        </div>
    )
}