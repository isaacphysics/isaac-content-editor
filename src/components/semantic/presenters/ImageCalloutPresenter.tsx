import React from "react";

import { Image, IsaacImageCallout } from "../../../isaac-data-types";

import { PresenterProps } from "../registry";
import { SemanticDocProp } from "../props/SemanticDocProp";
import { ContentValueOrChildrenPresenter } from "./ContentValueOrChildrenPresenter";

import styles from "../styles/imageCallout.module.css";

const emptyImage: Image = {type: "image", encoding: "markdown", value: ""};

export function ImageCalloutPresenter(props: PresenterProps<IsaacImageCallout>) {
    const {doc, update} = props;
    // Make sure the nested image is always presented as an image, even if it was missing from the JSON
    const docWithImage = doc.image ? doc : {...doc, image: emptyImage};

    return <div className={styles.imageCalloutWrapper}>
        <div className={styles.imageCalloutImage}>
            <SemanticDocProp doc={docWithImage} update={update} prop="image" typeOverride="image" name="Image" />
        </div>
        <div className={styles.imageCalloutText}>
            <ContentValueOrChildrenPresenter {...props} topLevel />
        </div>
    </div>;
}
