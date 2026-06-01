import React from "react";
import Card from "./Card";
import { FaSearch } from "react-icons/fa";
import { TbArrowsShuffle } from "react-icons/tb";
import { ImFolderOpen } from "react-icons/im";
import { useNavigate } from "react-router-dom";

const Cardsection = () => {
  const navigate = useNavigate();

  const handleScrollToSnippets = () => {
    document.getElementById('snippets-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFocusSearch = () => {
    document.getElementById('snippets-section')?.scrollIntoView({ behavior: 'smooth' });
    setTimeout(() => {
      document.getElementById('search-input')?.focus();
    }, 500);
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'stretch',
      gap: '1.25rem',
      padding: '0 2rem 3rem',
      flexWrap: 'wrap'
    }}>
      <Card
        icon={<ImFolderOpen size={22} />}
        title="Store & Organize"
        description="Categorize snippets by language — JavaScript, Python, C++, and more."
        bgColor="bg-blue-100"
        onClick={handleScrollToSnippets}
      />
      <Card
        icon={<FaSearch size={20} />}
        title="Quick Search"
        description="Find any snippet instantly using keywords from title or description."
        bgColor="bg-green-100"
        onClick={handleFocusSearch}
      />
      <Card
        icon={<TbArrowsShuffle size={22} />}
        title="Streamline Workflow"
        description="Manage, reuse, and copy code snippets efficiently across projects."
        bgColor="bg-purple-100"
        onClick={() => navigate('/addsnippet')}
      />
    </div>
  );
};

export default Cardsection;
