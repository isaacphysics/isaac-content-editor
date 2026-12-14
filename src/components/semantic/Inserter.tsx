import React, { useMemo, useState } from "react";
import { Button, Dropdown } from "react-bootstrap";

import { Box } from "./SemanticItem";
import { InsertButton, InserterProps } from "./presenters/ListChildrenPresenter";
import styles from "./styles/semantic.module.css";
import { generate } from "../../utils/keyedListHook";
import { Content } from "../../isaac-data-types";

const defaultBlockTypes = {
    "content": {type: "content", encoding: "markdown", value: ""},
    "question": {
        type: "isaacQuestion",
        encoding: "markdown",
        id: generate,
        choices: [],
        answer: {type: "content", encoding: "markdown", value: ""},
        // FIXME replace with `value: ""` if and when value snapshotting is implemented
        children: [{type: "content", encoding: "markdown", value: ""}]
    },
    "glossary term": {
        type: "glossaryTerm",
        encoding: "markdown",
        tags: [],
        explanation: {
            "type": "content",
            "value": "",
            "encoding": "markdown"
        },
    },
    "figure": {type: "figure", encoding: "markdown", value: ""},
    "image": {type: "image", encoding: "markdown", value: ""},
    "video": {type: "video", encoding: "markdown", src: "https://www.youtube.com/watch?v=<video_id>"},
    "tabs": {type: "content", layout: "tabs", encoding: "markdown", children: []},
    "code tabs": {type: "codeTabs", encoding: "markdown", children: []},
    "accordion": {type: "content", layout: "accordion", encoding: "markdown", children: []},
    "side-by-side layout": {type: "content", layout: "horizontal", encoding: "markdown", children: []},
    "external app embed": [
        {name: "desmos", type: "desmosEmbedding", encoding: "markdown", value: ""}, 
        {name: "geogebra", type: "geogebraEmbedding", encoding: "markdown", value: ""}
    ],
    "clearfix": {type: "content", layout: "clearfix", encoding: "markdown", value: ""},
    "callout": [
        {name: "callout", type: "content", layout: "callout", encoding: "markdown", value: "", subtitle: "regular"},
        {name: "image callout", type: "isaacImageCallout", encoding: "markdown", value: "", image: {type: "image", encoding: "markdown", value: ""}},
    ],
    "inline region": {type: "isaacInlineRegion", encoding: "markdown", id: generate, children: [], inlineQuestions: []},
    "card deck": {type: "isaacCardDeck", encoding: "markdown", value: ""},
    "code snippet": {
        type: "codeSnippet",
        language: "pseudocode",
        code: "",
        disableHighlighting: false,
    },
    "code snippet (interactive)": {
        type: "interactiveCodeSnippet",
        language: "python",
        code: "",
        disableHighlighting: false,
    }
};

export function Inserter({insert, forceOpen, position, blockTypes = defaultBlockTypes}: InserterProps & {blockTypes?: Record<string, Content | (Content & {name?: string})[]>} ) {
    const [isInserting, setInserting] = useState(false);

    const isOpen = forceOpen || isInserting;
    const onDelete = useMemo(() => forceOpen ? undefined : () => setInserting(false),
        [forceOpen]);
    return isOpen ?
        <Box name="?" onDelete={onDelete} className={styles.inserterBox}>
            <div className={styles.wrapper}>
                Please choose a block type:
                <br />
                {blockTypes && Object.entries(blockTypes).map(([name, empty]) => {
                    {/* TODO remove pe-0 and text-start after BS5 upgrade :) */}
                    if (Array.isArray(empty)) {
                        return <Dropdown key={name} as="span" className={styles.inserterDropdown}>
                            <Dropdown.Toggle variant="secondary" as="span">
                                <Button className="pe-0 pe-0" variant="link"> 
                                    {name}
                                </Button>
                            </Dropdown.Toggle>
                            <Dropdown.Menu>
                                <div className={styles.inserterDropdownMenu}>
                                    {empty.map((option) => {
                                        const {name: embedName, ...rest} = option;
                                        return <Button key={embedName} variant="link" className="w-100 text-start text-start px-4" onClick={() => {
                                            insert(position, {...rest});
                                            setInserting(false);
                                        }}>
                                            {option.name}
                                        </Button>;
                                    })}
                                </div>
                            </Dropdown.Menu>
                        </Dropdown>;
                    } else {
                        return <Button key={name} className="text-decoration-none" variant="link" onClick={() => {
                            insert(position, {...empty});
                            setInserting(false);
                        }}>
                            {name}
                        </Button>;
                    }
                })}
            </div>
        </Box>
        :
        <InsertButton onClick={() => setInserting(true)}/>;
}
