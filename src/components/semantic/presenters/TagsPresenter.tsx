import React, { useEffect, useRef, useState } from "react";
import { Button, Form } from "react-bootstrap";
import useSWR from "swr";

import { stagingFetcher } from "../../../services/isaacApi";
import { SUBJECTS_SCI } from "../../../services/constants";

import { PresenterProps } from "../registry";

import styles from "../styles/tags.module.css";

export function TagsPresenter({doc, update, subjectsOnly}: PresenterProps & {subjectsOnly?: boolean}) {
    const [searchString, setSearchString] = useState("");
    const inputRef = useRef<HTMLInputElement>(null);
    const {data: tagList} = useSWR<string[]>(
        searchString !== "" ? "content/tags" : null,
        stagingFetcher,
    );
    const searchList = subjectsOnly ? SUBJECTS_SCI : tagList;
    const [showTagList, setShowTagList] = useState(true);
    const [filteredTagList, setFilteredTagList] = useState<string[]>();

    useEffect(() => {
        setFilteredTagList(searchList?.filter(tag => tag.includes(searchString) && !doc.tags?.includes(tag)));
    }, [searchString, searchList, doc.tags]);

    function addTag(tag: string, autocomplete = false) {
        if (doc.tags?.includes(tag)) {
            return;
        }

        // On Enter, autocomplete if one option remains (not when a tag was explicitly chosen or created)
        let tagToSet = undefined;
        if (autocomplete && filteredTagList?.length === 1) {
            tagToSet = filteredTagList.at(0);
            setSearchString("");
        }
        // Otherwise, if possible select a tag from the available list
        if (filteredTagList?.includes(tag)) {
            tagToSet = tag;
            setSearchString("");
        }

        if (tagToSet || !subjectsOnly) {
            update({
                ...doc,
                // We do not need to add subjects in the subjectsOnly case
                tags: [...doc.tags ?? [], tagToSet ?? tag],
            });
        }

        if (tag === searchString) {
            setSearchString("");
            inputRef.current?.focus();
        }
    }

    function removeTag(tagToRemove: string) {
        const tags = doc.tags?.filter(tag => tag !== tagToRemove);
        update({...doc, tags});
    }

    function onKeyDown(e: React.KeyboardEvent) {
        if (e.key === "Enter") {
            addTag(searchString, true);
            e.preventDefault();
        }
    }

    return <div className={styles.wrapper}>
        {doc.tags?.map(tag => <Button key={tag} variant="outline-secondary" onClick={() => removeTag(tag)}>{tag} ➖</Button>)}
        <Form.Control value={searchString}
            onChange={(e) => setSearchString(e.target.value.toLowerCase())}
            placeholder={`Type to add ${subjectsOnly ? "subjects" : "tags"}...`}
            ref={inputRef}
            onKeyDown={onKeyDown}
        />
        {searchString !== "" && <div>
            <Button variant="secondary" onClick={() => setShowTagList(!showTagList)}>
                {showTagList ? 
                    `Hide ${subjectsOnly ? "subjects" : "tags"}` :
                    `Show available ${subjectsOnly ? "subjects" : "tags"}`}
            </Button>
            {showTagList && (filteredTagList?.map((tag) =>
                <Button key={tag} variant="outline-primary" onClick={() => addTag(tag)}>{tag} ➕</Button>
            ) ?? <em>Loading...</em>)}
            {!subjectsOnly && // Don't allow the addition of new subjects if it is subjectsOnly
                <Button variant="success" onClick={() => addTag(searchString)}>Create new tag: {searchString} ➕</Button>}
        </div>}
    </div>;
}
