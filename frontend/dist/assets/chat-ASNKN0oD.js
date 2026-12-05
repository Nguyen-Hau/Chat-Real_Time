import{n as e,r as t,t as n}from"./auth.service-Jsz0Obkr.js";import"./modulepreload-polyfill-Dezn_h7o.js";var r={getProfile:async()=>e.get(`/user/profile`),getFriends:async()=>e.get(`/friends`),getFriendRequests:async()=>e.get(`/friends/request`),sendFriendRequest:async(t,n=``)=>e.post(`/friends/request`,{to:t,message:n}),acceptFriendRequest:async t=>e.post(`/friends/request/${t}/accept`),declineFriendRequest:async t=>e.post(`/friends/request/${t}/decline`),getConversations:async()=>e.get(`/conversations`),createConversation:async(t,n,r)=>e.post(`/conversations`,{type:t,name:n,memberIds:r}),getMessages:async t=>e.post(`/conversations/${t}/message`),sendDirectMessage:async(t,n,r)=>e.post(`/messages/direct`,{recipientId:t,content:n,conversationId:r}),sendGroupMessage:async(t,n)=>e.post(`/messages/group`,{conversationId:t,content:n})},i=`/assets/logo-BGb3qpCR.png`,a=`<!-- SIZE 3 SIDEBAR: Header (Logo + Dark/Bright) | Body (Gửi Tin Nhắn Mới + Nhóm Chat + Bạn Bè) | Footer (Profile) -->
<aside class="sidebar-root" aria-label="Danh sách trò chuyện và hồ sơ">
    <!-- 1. Phần trên cùng: Logo & Công tắc Dark - Bright -->
    <div class="sidebar-header">
        <div class="brand-card">
            <div class="brand-logo-wrap">
                <img id="brand-logo-img" class="brand-logo-img" alt="Moji logo">
                <span class="brand-name">Moji</span>
            </div>

            <div class="theme-switch-wrap" title="Chuyển chế độ Sáng / Tối">
                <span class="theme-icon theme-icon-sun" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="4"></circle>
                        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                    </svg>
                </span>
                <label class="theme-toggle">
                    <input type="checkbox" id="theme-toggle-checkbox" aria-label="Bật tắt chế độ tối">
                    <span class="theme-toggle-slider"></span>
                </label>
                <span class="theme-icon theme-icon-moon" aria-hidden="true">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                    </svg>
                </span>
            </div>
        </div>
    </div>

    <!-- 2. Phần giữa: Nút Gửi Tin Nhắn Mới, Nhóm Chat, Bạn Bè -->
    <div class="sidebar-body chat-scroll">
        <!-- Nút Gửi Tin Nhắn Mới -->
        <button type="button" id="btn-new-message" class="new-message-card">
            <span class="new-message-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    <path d="M12 7v6M9 10h6"></path>
                </svg>
            </span>
            <span class="new-message-label">Gửi Tin Nhắn Mới</span>
        </button>

        <!-- Danh sách Nhóm Chat -->
        <section class="sidebar-section" aria-label="Nhóm chat">
            <div class="section-header">
                <h2 class="section-title">NHÓM CHAT</h2>
                <button type="button" id="btn-open-create-group" class="section-action-btn" title="Tạo nhóm chat mới" aria-label="Tạo nhóm chat mới">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <path d="M19 8v6M22 11h-6"></path>
                    </svg>
                </button>
            </div>
            <div id="group-list" class="conversation-list"></div>
        </section>

        <!-- Danh sách Bạn Bè -->
        <section class="sidebar-section" aria-label="Bạn bè">
            <div class="section-header">
                <h2 class="section-title">BẠN BÈ</h2>
                <button type="button" id="btn-open-add-friend" class="section-action-btn" title="Thêm bạn bè" aria-label="Thêm bạn bè">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <line x1="19" y1="8" x2="19" y2="14"></line>
                        <line x1="22" y1="11" x2="16" y2="11"></line>
                    </svg>
                </button>
            </div>
            <div id="friend-list" class="conversation-list"></div>
        </section>
    </div>

    <!-- 3. Phần cuối cùng: Thanh Profile & Popover Menu -->
    <div class="sidebar-footer">
        <!-- Popover Menu khi nhấn vào Profile -->
        <div id="profile-popover" class="profile-popover hidden" role="menu" aria-label="Tùy chọn tài khoản">
            <div class="profile-popover-header">
                <div id="popover-avatar" class="avatar-circle avatar-sm">U</div>
                <div class="profile-popover-info">
                    <p id="popover-display-name" class="profile-popover-name">User</p>
                    <p id="popover-username" class="profile-popover-username">@username</p>
                </div>
            </div>
            <div class="profile-popover-divider"></div>

            <button type="button" id="menu-open-account" class="profile-menu-item" role="menuitem">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                    <circle cx="12" cy="7" r="4"></circle>
                </svg>
                <span>Tài Khoản</span>
            </button>

            <button type="button" id="menu-open-notifications" class="profile-menu-item" role="menuitem">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"></path>
                    <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"></path>
                </svg>
                <span>Thông Báo</span>
                <span id="notif-badge-count" class="notif-badge hidden">0</span>
            </button>

            <div class="profile-popover-divider"></div>

            <button type="button" id="logout-btn" class="btn-logout" role="menuitem">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"></path>
                    <polyline points="16 17 21 12 16 7"></polyline>
                    <line x1="21" y1="12" x2="9" y2="12"></line>
                </svg>
                <span>Log out</span>
            </button>
        </div>

        <!-- Profile Trigger Bar -->
        <button type="button" id="profile-bar-trigger" class="profile-bar" aria-haspopup="true" aria-expanded="false">
            <div class="profile-bar-left">
                <div class="avatar-wrapper">
                    <div id="sidebar-user-avatar" class="avatar-circle avatar-md">U</div>
                    <span class="status-dot online" title="Đang hoạt động"></span>
                </div>
                <div class="profile-bar-meta">
                    <span id="sidebar-user-name" class="profile-bar-name">Đang tải...</span>
                    <span id="sidebar-user-username" class="profile-bar-username">@user</span>
                </div>
            </div>

            <div class="profile-bar-right">
                <span id="profile-notif-dot" class="profile-notif-dot hidden" title="Có lời mời kết bạn mới"></span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m7 15 5 5 5-5"></path>
                    <path d="m7 9 5-5 5 5"></path>
                </svg>
            </div>
        </button>
    </div>
</aside>
`,o=`<!-- KHUNG CHAT CHÍNH: Trạng thái chào mừng / Trên cùng (Header + nút đóng mở Size 3) | Giữa (Nội dung tin nhắn) | Cuối (Thanh soạn tin + File + Emoji + Gửi) -->
<section class="chat-box-root" aria-label="Khung trò chuyện">
    <!-- TRẠNG THÁI CHÀO MỪNG (Khi chưa chọn nhóm / bạn bè) -->
    <div id="chat-welcome-state" class="chat-welcome-state">
        <button type="button" id="btn-toggle-sidebar-welcome" class="btn-sidebar-toggle welcome-sidebar-btn" title="Đóng / mở thanh bên" aria-label="Đóng mở thanh bên">
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                <path d="M9 3v18"></path>
            </svg>
        </button>

        <div class="welcome-center">
            <div class="welcome-orb">
                <div class="welcome-orb-inner">
                    <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
                    </svg>
                </div>
            </div>
            <h1 class="welcome-title">Chào mừng bạn đến với Moji!</h1>
            <p class="welcome-subtitle">Chọn một cuộc hội thoại để bắt đầu chat!</p>
        </div>
    </div>

    <!-- KHUNG CHAT ĐANG HOẠT ĐỘNG -->
    <div id="chat-active-view" class="chat-active-view hidden">
        <!-- 1. Phần trên cùng: Nút đóng/mở Size 3 + Avatar + Tên nhóm/Bạn bè -->
        <header class="chat-header">
            <div class="chat-header-left">
                <button type="button" id="btn-toggle-sidebar" class="btn-sidebar-toggle" title="Đóng / mở danh sách (Size 3)" aria-label="Đóng mở thanh bên">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="18" height="18" x="3" y="3" rx="2"></rect>
                        <path d="M9 3v18"></path>
                    </svg>
                </button>

                <div class="chat-header-user">
                    <div id="chat-header-avatar" class="chat-header-avatar-slot"></div>
                    <div class="chat-header-meta">
                        <h2 id="chat-header-name" class="chat-header-name">Tên cuộc trò chuyện</h2>
                        <span id="chat-header-status" class="chat-header-status">Đang hoạt động</span>
                    </div>
                </div>
            </div>

            <div class="chat-header-actions">
                <button type="button" id="btn-chat-info" class="chat-header-icon-btn" title="Thông tin cuộc trò chuyện" aria-label="Thông tin cuộc trò chuyện">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="10"></circle>
                        <path d="M12 16v-4"></path>
                        <path d="M12 8h.01"></path>
                    </svg>
                </button>
            </div>
        </header>

        <!-- 2. Phần giữa: Nội dung tin nhắn -->
        <div id="chat-body" class="chat-body chat-scroll">
            <div id="chat-empty-messages" class="chat-empty-messages hidden">
                Chưa có tin nhắn nào trong cuộc trò chuyện này.
            </div>
            <div id="chat-messages-list" class="chat-messages-list"></div>
        </div>

        <!-- 3. Phần cuối cùng: Thanh gõ tin nhắn, gửi ảnh/file, Emoji, nút gửi -->
        <footer class="chat-input-footer">
            <!-- Xem trước ảnh / file trước khi gửi -->
            <div id="attachment-preview-bar" class="attachment-preview-bar hidden"></div>

            <!-- Bảng chọn Emoji -->
            <div id="emoji-picker-popover" class="emoji-picker-popover hidden" role="dialog" aria-label="Chọn biểu tượng cảm xúc">
                <div class="emoji-picker-header">
                    <span>Emoji</span>
                    <div id="emoji-categories" class="emoji-categories">
                        <button type="button" class="emoji-cat-btn active" data-cat="smileys" title="Cảm xúc">😊</button>
                        <button type="button" class="emoji-cat-btn" data-cat="gestures" title="Cử chỉ">👍</button>
                        <button type="button" class="emoji-cat-btn" data-cat="hearts" title="Trái tim">💜</button>
                        <button type="button" class="emoji-cat-btn" data-cat="objects" title="Hoạt động">🎉</button>
                    </div>
                </div>
                <div id="emoji-grid" class="emoji-grid chat-scroll"></div>
            </div>

            <form id="chat-send-form" class="chat-input-form">
                <input type="file" id="chat-file-input" class="hidden" multiple accept="image/*,.pdf,.doc,.docx,.xls,.xlsx,.txt,.zip">

                <button type="button" id="btn-attach-file" class="chat-input-tool-btn" title="Gửi ảnh hoặc tệp đính kèm" aria-label="Gửi ảnh hoặc tệp">
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <rect width="18" height="18" x="3" y="3" rx="2" ry="2"></rect>
                        <circle cx="9" cy="9" r="2"></circle>
                        <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21"></path>
                    </svg>
                </button>

                <div class="chat-input-wrapper">
                    <textarea id="chat-message-input" class="chat-message-input" rows="1" placeholder="Soạn tin nhắn..."></textarea>

                    <button type="button" id="btn-toggle-emoji" class="chat-emoji-btn" title="Chèn Emoji" aria-label="Mở bảng Emoji">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="12" r="10"></circle>
                            <path d="M8 14s1.5 2 4 2 4-2 4-2"></path>
                            <line x1="9" y1="9" x2="9.01" y2="9"></line>
                            <line x1="15" y1="9" x2="15.01" y2="9"></line>
                        </svg>
                    </button>
                </div>

                <button type="submit" id="btn-send-message" class="chat-send-btn" title="Gửi tin nhắn" aria-label="Gửi tin nhắn">
                    <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round">
                        <path d="m22 2-7 20-4-9-9-4Z"></path>
                        <path d="M22 2 11 13"></path>
                    </svg>
                </button>
            </form>
        </footer>
    </div>
</section>
`,s=`<!-- CÁC MODAL: Gửi Tin Nhắn Mới | Tạo Nhóm Chat Mới | Kết Bạn | Lời Mời Kết Bạn | Profile & Settings -->

<!-- 1. MODAL: GỬI TIN NHẮN MỚI (Tất cả bạn bè) -->
<div id="modal-new-message" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="modal-new-message-title">
    <div class="modal-dialog modal-sm">
        <div class="modal-header">
            <h3 id="modal-new-message-title" class="modal-title">Gửi Tin Nhắn Mới</h3>
            <button type="button" class="modal-close-btn" data-close-modal="modal-new-message" aria-label="Đóng">&times;</button>
        </div>
        <div class="modal-body">
            <div class="modal-field">
                <input type="text" id="new-message-search" class="modal-input" placeholder="Tìm kiếm bạn bè theo tên hoặc @username...">
            </div>
            <div id="new-message-friends-list" class="modal-friend-picker-list chat-scroll"></div>
        </div>
    </div>
</div>

<!-- 2. MODAL: TẠO NHÓM CHAT MỚI -->
<div id="modal-create-group" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="modal-create-group-title">
    <div class="modal-dialog modal-sm">
        <div class="modal-header">
            <h3 id="modal-create-group-title" class="modal-title">Tạo Nhóm Chat Mới</h3>
            <button type="button" class="modal-close-btn" data-close-modal="modal-create-group" aria-label="Đóng">&times;</button>
        </div>
        <form id="create-group-form" class="modal-body">
            <div class="modal-field">
                <label for="group-name-input" class="modal-label">Tên nhóm</label>
                <input type="text" id="group-name-input" class="modal-input" placeholder="Nhóm họp lớp" required>
            </div>

            <div class="modal-field">
                <label for="group-member-search" class="modal-label">Mời thành viên</label>
                <input type="text" id="group-member-search" class="modal-input modal-input-focus-purple" placeholder="Tìm theo tên hiển thị...">
            </div>

            <div id="selected-group-members" class="selected-members-chips hidden"></div>
            <div id="group-member-list" class="group-member-list chat-scroll"></div>

            <div class="modal-footer-single">
                <button type="submit" class="btn-gradient-primary btn-full">
                    <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                        <circle cx="9" cy="7" r="4"></circle>
                        <line x1="19" y1="8" x2="19" y2="14"></line>
                        <line x1="22" y1="11" x2="16" y2="11"></line>
                    </svg>
                    <span>Tạo nhóm</span>
                </button>
            </div>
        </form>
    </div>
</div>

<!-- 3. MODAL: KẾT BẠN -->
<div id="modal-add-friend" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="modal-add-friend-title">
    <div class="modal-dialog modal-sm">
        <div class="modal-header">
            <h3 id="modal-add-friend-title" class="modal-title">Kết Bạn</h3>
            <button type="button" class="modal-close-btn" data-close-modal="modal-add-friend" aria-label="Đóng">&times;</button>
        </div>
        <form id="add-friend-form" class="modal-body">
            <div class="modal-field">
                <label for="add-friend-username" class="modal-label">Tìm bằng username</label>
                <input type="text" id="add-friend-username" class="modal-input" placeholder="Gõ tên username vào đây..." required>
            </div>

            <div id="add-friend-result" class="add-friend-result hidden"></div>

            <div class="modal-actions-row">
                <button type="button" class="btn-secondary-outline" data-close-modal="modal-add-friend">Cancel</button>
                <button type="submit" class="btn-gradient-primary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="11" cy="11" r="8"></circle>
                        <path d="m21 21-4.3-4.3"></path>
                    </svg>
                    <span>Tìm</span>
                </button>
            </div>
        </form>
    </div>
</div>

<!-- 4. MODAL: LỜI MỜI KẾT BẠN (THÔNG BÁO) -->
<div id="modal-friend-requests" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="modal-friend-requests-title">
    <div class="modal-dialog modal-sm">
        <div class="modal-header">
            <h3 id="modal-friend-requests-title" class="modal-title">Lời mời kết bạn</h3>
            <button type="button" class="modal-close-btn" data-close-modal="modal-friend-requests" aria-label="Đóng">&times;</button>
        </div>
        <div class="modal-body">
            <div class="segmented-tabs" role="tablist">
                <button type="button" id="tab-req-received" class="segmented-tab active" data-req-tab="received" role="tab" aria-selected="true">Đã nhận</button>
                <button type="button" id="tab-req-sent" class="segmented-tab" data-req-tab="sent" role="tab" aria-selected="false">Đã gửi</button>
            </div>

            <div id="friend-requests-list" class="friend-requests-list chat-scroll"></div>
        </div>
    </div>
</div>

<!-- 5. MODAL: PROFILE & SETTINGS (Tài Khoản / Cấu Hình / Bảo Mật) -->
<div id="modal-profile-settings" class="modal-backdrop hidden" role="dialog" aria-modal="true" aria-labelledby="modal-profile-settings-title">
    <div class="modal-dialog modal-lg">
        <div class="modal-header">
            <h3 id="modal-profile-settings-title" class="modal-title">Profile &amp; Settings</h3>
            <button type="button" class="modal-close-btn" data-close-modal="modal-profile-settings" aria-label="Đóng">&times;</button>
        </div>

        <div class="modal-body modal-profile-body chat-scroll">
            <!-- Hero Banner -->
            <div class="profile-hero-banner">
                <div class="profile-hero-left">
                    <div class="profile-hero-avatar-wrap">
                        <div id="modal-profile-avatar" class="avatar-circle avatar-xl">U</div>
                        <label for="profile-avatar-upload" class="profile-avatar-camera" title="Đổi ảnh đại diện">
                            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path>
                                <circle cx="12" cy="13" r="3"></circle>
                            </svg>
                        </label>
                        <input type="file" id="profile-avatar-upload" class="hidden" accept="image/*">
                    </div>
                    <div class="profile-hero-info">
                        <h4 id="modal-profile-hero-name" class="profile-hero-name">User Một</h4>
                        <p id="modal-profile-hero-bio" class="profile-hero-bio">Sẵn sàng kết nối và trò chuyện mọi lúc.</p>
                    </div>
                </div>
                <span class="online-pill">
                    <span class="online-pill-dot"></span>
                    Online
                </span>
            </div>

            <!-- 3 Tabs -->
            <div class="profile-settings-tabs" role="tablist">
                <button type="button" class="profile-tab-btn active" data-profile-tab="account" role="tab" aria-selected="true">Tài Khoản</button>
                <button type="button" class="profile-tab-btn" data-profile-tab="config" role="tab" aria-selected="false">Cấu Hình</button>
                <button type="button" class="profile-tab-btn" data-profile-tab="security" role="tab" aria-selected="false">Bảo Mật</button>
            </div>

            <!-- Tab 1: Tài Khoản -->
            <div id="profile-panel-account" class="profile-tab-panel">
                <div class="settings-card">
                    <div class="settings-card-header">
                        <h4 class="settings-card-title">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"></path>
                                <circle cx="12" cy="7" r="4"></circle>
                            </svg>
                            <span>Thông tin cá nhân</span>
                        </h4>
                        <p class="settings-card-subtitle">Cập nhật chi tiết cá nhân và thông tin hồ sơ của bạn</p>
                    </div>

                    <form id="profile-info-form">
                        <div class="profile-form-grid">
                            <div class="modal-field">
                                <label for="profile-input-displayname" class="modal-label">Tên hiển thị</label>
                                <input type="text" id="profile-input-displayname" class="modal-input" required>
                            </div>
                            <div class="modal-field">
                                <label for="profile-input-username" class="modal-label">Tên người dùng</label>
                                <input type="text" id="profile-input-username" class="modal-input" required>
                            </div>
                            <div class="modal-field">
                                <label for="profile-input-email" class="modal-label">Email</label>
                                <input type="email" id="profile-input-email" class="modal-input" required>
                            </div>
                            <div class="modal-field">
                                <label for="profile-input-phone" class="modal-label">Số điện thoại</label>
                                <input type="tel" id="profile-input-phone" class="modal-input">
                            </div>
                        </div>

                        <div class="modal-field">
                            <label for="profile-input-bio" class="modal-label">Giới thiệu</label>
                            <textarea id="profile-input-bio" class="modal-textarea" rows="3" maxlength="500" placeholder="Giới thiệu ngắn về bạn..."></textarea>
                        </div>

                        <div class="settings-save-row">
                            <button type="submit" class="btn-gradient-primary">Lưu thay đổi</button>
                        </div>
                    </form>
                </div>
            </div>

            <!-- Tab 2: Cấu Hình (Dark/Bright + Notification Preferences) -->
            <div id="profile-panel-config" class="profile-tab-panel hidden">
                <div class="settings-card">
                    <div class="settings-card-header">
                        <h4 class="settings-card-title">Cấu hình giao diện &amp; ứng dụng</h4>
                        <p class="settings-card-subtitle">Tùy chỉnh giao diện Sáng / Tối và thông báo cuộc trò chuyện</p>
                    </div>

                    <div class="config-option-row">
                        <div>
                            <p class="config-option-title">Chế độ giao diện</p>
                            <p class="config-option-desc">Chuyển đổi giữa giao diện Bright (Sáng) và Dark (Tối)</p>
                        </div>
                        <div class="config-theme-pills">
                            <button type="button" id="btn-theme-light" class="theme-mode-pill active" data-set-theme="light">Bright</button>
                            <button type="button" id="btn-theme-dark" class="theme-mode-pill" data-set-theme="dark">Dark</button>
                        </div>
                    </div>

                    <div class="config-option-row">
                        <div>
                            <p class="config-option-title">Hiển thị trạng thái Online</p>
                            <p class="config-option-desc">Cho phép bạn bè thấy khi bạn đang trực tuyến</p>
                        </div>
                        <label class="switch-control">
                            <input type="checkbox" id="config-online-status" checked>
                            <span class="switch-slider"></span>
                        </label>
                    </div>

                    <div class="config-option-row">
                        <div>
                            <p class="config-option-title">Enter để gửi tin nhắn</p>
                            <p class="config-option-desc">Nhấn Shift + Enter để xuống dòng nhanh</p>
                        </div>
                        <label class="switch-control">
                            <input type="checkbox" id="config-enter-send" checked>
                            <span class="switch-slider"></span>
                        </label>
                    </div>
                </div>
            </div>

            <!-- Tab 3: Bảo Mật -->
            <div id="profile-panel-security" class="profile-tab-panel hidden">
                <div class="settings-card">
                    <div class="settings-card-header">
                        <h4 class="settings-card-title">Đổi mật khẩu &amp; Bảo mật</h4>
                        <p class="settings-card-subtitle">Bảo vệ tài khoản Chat Real-Time của bạn</p>
                    </div>

                    <form id="profile-security-form">
                        <div class="modal-field">
                            <label for="security-current-password" class="modal-label">Mật khẩu hiện tại</label>
                            <input type="password" id="security-current-password" class="modal-input" placeholder="Nhập mật khẩu hiện tại" required>
                        </div>
                        <div class="profile-form-grid">
                            <div class="modal-field">
                                <label for="security-new-password" class="modal-label">Mật khẩu mới</label>
                                <input type="password" id="security-new-password" class="modal-input" placeholder="Nhập mật khẩu mới" required>
                            </div>
                            <div class="modal-field">
                                <label for="security-confirm-password" class="modal-label">Xác nhận mật khẩu mới</label>
                                <input type="password" id="security-confirm-password" class="modal-input" placeholder="Nhập lại mật khẩu mới" required>
                            </div>
                        </div>
                        <div class="settings-save-row">
                            <button type="submit" class="btn-gradient-primary">Cập nhật mật khẩu</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    </div>
</div>
`,c={smileys:[`😀`,`😄`,`😁`,`😆`,`😅`,`😂`,`🤣`,`😊`,`😇`,`🙂`,`😉`,`😍`,`🥰`,`😘`,`😋`,`😜`,`🤪`,`🥳`,`😎`,`🤩`,`🤔`,`😢`,`😭`,`😡`],gestures:[`👍`,`👎`,`👏`,`🙌`,`🤝`,`🙏`,`✌️`,`🤞`,`🤟`,`🤘`,`👌`,`🫶`,`💪`,`👋`,`🤙`,`👏`,`✍️`,`👀`,`🔥`,`✨`,`💯`],hearts:[`❤️`,`🧡`,`💛`,`💚`,`💙`,`💜`,`🩷`,`🩵`,`🤍`,`🖤`,`💖`,`💗`,`💓`,`💞`,`💕`,`💘`,`💝`,`💌`,`🌸`,`🌹`,`🦋`],objects:[`🎉`,`🎊`,`🎁`,`🎈`,`🏆`,`☕`,`🧋`,`🍕`,`🍰`,`🎵`,`🎧`,`💻`,`📱`,`📸`,`📎`,`📝`,`🚀`,`⭐`,`🌙`,`☀️`,`⚡`]},l=[{_id:`friend-linh`,displayName:`Linh Vũ`,username:`linhvu`,email:`linhvu@moji.chat`,phone:`0901234567`,bio:`Yêu công nghệ và cà phê sáng.`,avatarUrl:``,online:!0,lastMessage:`Chào buổi sáng nhé!`,lastTime:`09:15`,unread:0},{_id:`friend-minh`,displayName:`Minh Trần`,username:`minhtran`,email:`minhtran@moji.chat`,phone:`0912345678`,bio:`Frontend & UI/UX Designer.`,avatarUrl:``,online:!0,lastMessage:`Tài liệu đồ án mình gửi rồi nha.`,lastTime:`Hôm qua`,unread:2},{_id:`friend-an`,displayName:`An Nguyễn`,username:`annguyen`,email:`annguyen@moji.chat`,phone:`0987654321`,bio:`Backend Node.js & MongoDB.`,avatarUrl:``,online:!1,lastMessage:`Tối nay họp nhóm lúc 8h nhé.`,lastTime:`Thứ 2`,unread:0}],u=[{_id:`group-chat-vui`,type:`group`,name:`Nhóm chat vui`,memberIds:[`me`,`friend-linh`,`friend-minh`],memberCount:3,lastMessage:`Linh Vũ: Hẹn gặp mọi người cuối tuần!`,lastTime:`11:45`,unread:0},{_id:`group-do-an`,type:`group`,name:`Đồ Án Tốt Nghiệp`,memberIds:[`me`,`friend-linh`,`friend-minh`,`friend-an`],memberCount:4,lastMessage:`Đã cập nhật giao diện Dark / Bright mode.`,lastTime:`10:20`,unread:1}],d={"group-chat-vui":[{_id:`m1`,senderId:`friend-linh`,senderName:`Linh Vũ`,content:`Chào cả nhà! Hôm nay mọi người thế nào?`,createdAt:`11:40`,attachments:[]},{_id:`m2`,senderId:`me`,senderName:`User Một`,content:`Mọi thứ ổn lắm, mình đang hoàn thiện giao diện chat real-time nè 💜`,createdAt:`11:42`,attachments:[]},{_id:`m3`,senderId:`friend-minh`,senderName:`Minh Trần`,content:`Giao diện nhìn mượt và hiện đại quá!`,createdAt:`11:45`,attachments:[]}],"friend-minh":[{_id:`m4`,senderId:`friend-minh`,senderName:`Minh Trần`,content:`Tài liệu đồ án mình gửi rồi nha, bạn kiểm tra thử nhé.`,createdAt:`Hôm qua`,attachments:[]}]},f=[{_id:`dir-huy`,displayName:`Huy Hoàng`,username:`huyhoang`,online:!0},{_id:`dir-thao`,displayName:`Thảo Vy`,username:`thaovy`,online:!0},{_id:`dir-khoa`,displayName:`Đăng Khoa`,username:`dangkhoa`,online:!1}],p={currentUser:{_id:`me`,displayName:`User Một`,username:`user1`,email:`user1@moji.chat`,phone:`0988776655`,bio:`Chào mọi người, mình đang sử dụng Moji Chat Real-Time!`,avatarUrl:``},theme:localStorage.getItem(`chatTheme`)||`light`,enterToSend:!0,showOnlineStatus:!0,sidebarCollapsed:!1,activeTarget:null,groups:[...u],friends:[...l],messagesByTarget:structuredClone(d),friendRequests:{received:[{_id:`req-1`,from:{_id:`dir-thao`,displayName:`Thảo Vy`,username:`thaovy`,avatarUrl:``},message:`Kết bạn với mình nhé!`}],sent:[]},requestTab:`received`,selectedGroupMembers:new Set,pendingAttachments:[],emojiCategory:`smileys`,isOfflineDemo:!1};function m(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#39;`)}function h(e){let t=(e||`U`).trim();return t?t.charAt(0).toUpperCase():`U`}function g(){return new Date().toLocaleTimeString(`vi-VN`,{hour:`2-digit`,minute:`2-digit`})}function _(e,t=`avatar-md`){let n=e?.displayName||e?.name||`User`;return e?.avatarUrl?`<div class="avatar-circle ${t}"><img src="${m(e.avatarUrl)}" alt="${m(n)}"></div>`:`<div class="avatar-circle ${t}">${m(h(n))}</div>`}function v(e){let t=(e.memberIds||[]).slice(0,3).map(t=>t===p.currentUser._id||t===`me`?p.currentUser.displayName:p.friends.find(e=>e._id===t)?.displayName||e.name);for(;t.length<3;)t.push(e.name||`G`);return`
    <div class="group-avatar-stack" aria-hidden="true">
      <span class="stack-item">${m(h(t[0]))}</span>
      <span class="stack-item">${m(h(t[1]))}</span>
      <span class="stack-item">${m(h(t[2]))}</span>
    </div>
  `}function y(e,t=`info`){let n=document.getElementById(`chat-toast-container`);if(!n)return;let r=document.createElement(`div`);r.className=`chat-toast toast-${t}`,r.textContent=e,n.appendChild(r),setTimeout(()=>{r.style.opacity=`0`,r.style.transform=`translateY(-6px)`,r.style.transition=`all 0.2s ease`,setTimeout(()=>r.remove(),220)},2800)}function b(e){p.theme=e===`dark`?`dark`:`light`,document.documentElement.setAttribute(`data-theme`,p.theme),localStorage.setItem(`chatTheme`,p.theme);let t=document.getElementById(`theme-toggle-checkbox`);t&&(t.checked=p.theme===`dark`);let n=document.getElementById(`btn-theme-light`),r=document.getElementById(`btn-theme-dark`);n&&r&&(n.classList.toggle(`active`,p.theme===`light`),r.classList.toggle(`active`,p.theme===`dark`))}function x(){document.getElementById(`slot-chat-profile`).innerHTML=a,document.getElementById(`slot-chat-box`).innerHTML=o,document.getElementById(`slot-chat-modal`).innerHTML=s;let e=document.getElementById(`brand-logo-img`);e&&(e.src=i)}function S(){let e=p.currentUser,t=(t,n)=>{t&&(t.className=`avatar-circle ${n}`,e.avatarUrl?t.innerHTML=`<img src="${m(e.avatarUrl)}" alt="${m(e.displayName)}">`:t.textContent=h(e.displayName))};t(document.getElementById(`sidebar-user-avatar`),`avatar-md`),t(document.getElementById(`popover-avatar`),`avatar-sm`),t(document.getElementById(`modal-profile-avatar`),`avatar-xl`);let n=(e,t)=>{let n=document.getElementById(e);n&&(n.textContent=t)};n(`sidebar-user-name`,e.displayName),n(`sidebar-user-username`,`@${e.username}`),n(`popover-display-name`,e.displayName),n(`popover-username`,`@${e.username}`),n(`modal-profile-hero-name`,e.displayName),n(`modal-profile-hero-bio`,e.bio||`Chưa có giới thiệu.`);let r=(e,t)=>{let n=document.getElementById(e);n&&(n.value=t||``)};r(`profile-input-displayname`,e.displayName),r(`profile-input-username`,e.username),r(`profile-input-email`,e.email),r(`profile-input-phone`,e.phone),r(`profile-input-bio`,e.bio)}function C(){let e=p.friendRequests.received.length,t=document.getElementById(`notif-badge-count`),n=document.getElementById(`profile-notif-dot`);t&&(t.textContent=String(e),t.classList.toggle(`hidden`,e===0)),n&&n.classList.toggle(`hidden`,e===0);let r=document.getElementById(`tab-req-received`),i=document.getElementById(`tab-req-sent`);r&&(r.textContent=`Đã nhận (${p.friendRequests.received.length})`),i&&(i.textContent=`Đã gửi (${p.friendRequests.sent.length})`)}function w(){let e=document.getElementById(`group-list`);if(e){if(p.groups.length===0){e.innerHTML=`<div class="conversation-empty">Chưa có nhóm chat nào. Nhấn biểu tượng + để tạo nhóm!</div>`;return}e.innerHTML=p.groups.map(e=>`
        <button type="button" class="conversation-item ${p.activeTarget?.kind===`group`&&p.activeTarget.id===e._id?`active`:``}" data-kind="group" data-id="${m(e._id)}">
          ${v(e)}
          <div class="conversation-meta">
            <div class="conversation-top-row">
              <span class="conversation-name">${m(e.name)}</span>
              <span class="conversation-time">${m(e.lastTime||``)}</span>
            </div>
            <div class="conversation-bottom-row">
              <span class="conversation-preview">${e.memberCount} thành viên</span>
              ${e.unread>0?`<span class="conversation-unread">${e.unread}</span>`:`<span class="conversation-more">•••</span>`}
            </div>
          </div>
        </button>
      `).join(``)}}function T(){let e=document.getElementById(`friend-list`);if(e){if(p.friends.length===0){e.innerHTML=`<div class="conversation-empty">Chưa có bạn bè. Nhấn nút thêm bạn để kết nối!</div>`;return}e.innerHTML=p.friends.map(e=>{let t=p.activeTarget?.kind===`friend`&&p.activeTarget.id===e._id,n=e.online&&p.showOnlineStatus?`online`:``;return`
        <button type="button" class="conversation-item ${t?`active`:``}" data-kind="friend" data-id="${m(e._id)}">
          <div class="avatar-wrapper">
            ${_(e,`avatar-md`)}
            <span class="status-dot ${n}"></span>
          </div>
          <div class="conversation-meta">
            <div class="conversation-top-row">
              <span class="conversation-name">${m(e.displayName)}</span>
              <span class="conversation-time">${m(e.lastTime||``)}</span>
            </div>
            <div class="conversation-bottom-row">
              <span class="conversation-preview">${m(e.lastMessage||`Bắt đầu trò chuyện`)}</span>
              ${e.unread>0?`<span class="conversation-unread">${e.unread}</span>`:`<span class="conversation-more">•••</span>`}
            </div>
          </div>
        </button>
      `}).join(``)}}function E(e){return e?e.kind===`group`?p.groups.find(t=>t._id===e.id)||null:p.friends.find(t=>t._id===e.id)||null:null}function D(){let e=document.getElementById(`chat-welcome-state`),t=document.getElementById(`chat-active-view`),n=E(p.activeTarget);if(!n){e?.classList.remove(`hidden`),t?.classList.add(`hidden`);return}e?.classList.add(`hidden`),t?.classList.remove(`hidden`);let r=document.getElementById(`chat-header-avatar`),i=document.getElementById(`chat-header-name`),a=document.getElementById(`chat-header-status`);if(p.activeTarget.kind===`group`)r.innerHTML=v(n),i.textContent=n.name,a.textContent=`${n.memberCount} thành viên`,a.classList.remove(`is-online`);else{let e=n.online&&p.showOnlineStatus;r.innerHTML=`
      <div class="avatar-wrapper">
        ${_(n,`avatar-md`)}
        <span class="status-dot ${e?`online`:``}"></span>
      </div>
    `,i.textContent=n.displayName,a.textContent=e?`Đang hoạt động`:`Ngoại tuyến`,a.classList.toggle(`is-online`,e)}O()}function O(){let e=document.getElementById(`chat-messages-list`),t=document.getElementById(`chat-empty-messages`),n=document.getElementById(`chat-body`);if(!e||!t||!p.activeTarget)return;let r=p.messagesByTarget[p.activeTarget.id]||[];if(r.length===0){e.innerHTML=``,t.classList.remove(`hidden`);return}t.classList.add(`hidden`);let i=p.activeTarget.kind===`group`;e.innerHTML=r.map(e=>{let t=e.senderId===p.currentUser._id||e.senderId===`me`,n=t?p.currentUser:p.friends.find(t=>t._id===e.senderId)||{displayName:e.senderName||`Thành viên`},r=(e.attachments||[]).map(e=>e.isImage?`<img src="${m(e.url)}" alt="${m(e.name)}" class="message-image-thumb">`:`
            <a href="${m(e.url)}" download="${m(e.name)}" class="message-file-chip">
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                <polyline points="14 2 14 8 20 8"></polyline>
              </svg>
              <span>${m(e.name)}</span>
            </a>
          `).join(``);return`
        <div class="message-row ${t?`is-self`:`is-other`}">
          ${t?``:`<div class="message-avatar">${_(n,`avatar-sm`)}</div>`}
          <div class="message-content-col">
            ${!t&&i?`<span class="message-sender-name">${m(n.displayName)}</span>`:``}
            ${e.content?`<div class="message-bubble">${m(e.content)}</div>`:``}
            ${r?`<div class="message-attachments">${r}</div>`:``}
            <span class="message-time">${m(e.createdAt||``)}</span>
          </div>
        </div>
      `}).join(``),n&&(n.scrollTop=n.scrollHeight)}async function k(e,t){p.activeTarget={kind:e,id:t};let n=E(p.activeTarget);if(n&&(n.unread=0),window.innerWidth<=920&&B(!0),w(),T(),D(),!p.isOfflineDemo&&n?.conversationId)try{let e=(await r.getMessages(n.conversationId)).data?.message||[];Array.isArray(e)&&e.length>0&&(p.messagesByTarget[t]=e.map(e=>({_id:e._id,senderId:e.senderId,senderName:e.senderName||`Thành viên`,content:e.content||``,createdAt:e.createdAt?new Date(e.createdAt).toLocaleTimeString(`vi-VN`,{hour:`2-digit`,minute:`2-digit`}):``,attachments:e.imgUrl?[{name:`Hình ảnh`,url:e.imgUrl,isImage:!0}]:[]})),O())}catch{}document.getElementById(`chat-message-input`)?.focus()}function A(){let e=document.getElementById(`attachment-preview-bar`);if(e){if(p.pendingAttachments.length===0){e.innerHTML=``,e.classList.add(`hidden`);return}e.classList.remove(`hidden`),e.innerHTML=p.pendingAttachments.map((e,t)=>`
      <div class="attachment-preview-item">
        ${e.isImage?`<img src="${m(e.url)}" alt="${m(e.name)}">`:``}
        <span class="attachment-preview-name">${m(e.name)}</span>
        <button type="button" class="attachment-remove-btn" data-remove-att="${t}" aria-label="Xóa tệp">&times;</button>
      </div>
    `).join(``)}}function j(){let e=document.getElementById(`emoji-grid`);e&&(e.innerHTML=(c[p.emojiCategory]||c.smileys).map(e=>`<button type="button" class="emoji-item-btn" data-emoji="${e}">${e}</button>`).join(``))}function M(e,t){let n=e.selectionStart??e.value.length,r=e.selectionEnd??e.value.length;e.value=e.value.slice(0,n)+t+e.value.slice(r);let i=n+t.length;e.setSelectionRange(i,i),e.focus(),N(e)}function N(e){e&&(e.style.height=`auto`,e.style.height=`${Math.min(e.scrollHeight,110)}px`)}async function P(e){if(e.preventDefault(),!p.activeTarget)return;let t=document.getElementById(`chat-message-input`),n=t.value.trim(),i=[...p.pendingAttachments];if(!n&&i.length===0)return;let a=p.activeTarget.id,o=g(),s={_id:`msg-${Date.now()}`,senderId:p.currentUser._id,senderName:p.currentUser.displayName,content:n,createdAt:o,attachments:i};p.messagesByTarget[a]||(p.messagesByTarget[a]=[]),p.messagesByTarget[a].push(s);let c=E(p.activeTarget);if(c&&(c.lastMessage=n||(i[0]?.isImage?`Đã gửi một hình ảnh`:`Đã gửi tệp: ${i[0]?.name}`),c.lastTime=o),t.value=``,N(t),p.pendingAttachments=[],A(),document.getElementById(`emoji-picker-popover`)?.classList.add(`hidden`),document.getElementById(`btn-toggle-emoji`)?.classList.remove(`active`),w(),T(),O(),!p.isOfflineDemo&&n&&c)try{p.activeTarget.kind===`group`&&c.conversationId?await r.sendGroupMessage(c.conversationId,n):p.activeTarget.kind===`friend`&&await r.sendDirectMessage(c._id,n,c.conversationId)}catch{}}function F(e){V();let t=document.getElementById(e);t&&t.classList.remove(`hidden`)}function I(e){let t=document.getElementById(e);t&&t.classList.add(`hidden`)}function L(e=``){let t=document.getElementById(`new-message-friends-list`);if(!t)return;let n=e.trim().toLowerCase(),r=p.friends.filter(e=>e.displayName.toLowerCase().includes(n)||e.username.toLowerCase().includes(n));if(r.length===0){t.innerHTML=`<div class="requests-empty-text">Không tìm thấy bạn bè phù hợp.</div>`;return}t.innerHTML=r.map(e=>`
      <button type="button" class="picker-row" data-pick-friend="${m(e._id)}">
        <div class="picker-row-left">
          <div class="avatar-wrapper">
            ${_(e,`avatar-md`)}
            <span class="status-dot ${e.online&&p.showOnlineStatus?`online`:``}"></span>
          </div>
          <div class="picker-row-info">
            <span class="picker-row-name">${m(e.displayName)}</span>
            <span class="picker-row-sub">@${m(e.username)}</span>
          </div>
        </div>
        <span class="conversation-time">Nhắn tin</span>
      </button>
    `).join(``)}function R(e=``){let t=document.getElementById(`selected-group-members`),n=document.getElementById(`group-member-list`);if(!t||!n)return;let r=p.friends.filter(e=>p.selectedGroupMembers.has(e._id));t.classList.toggle(`hidden`,r.length===0),t.innerHTML=r.map(e=>`
      <span class="member-chip">
        ${m(e.displayName)}
        <button type="button" data-unselect-member="${m(e._id)}" aria-label="Bỏ chọn">&times;</button>
      </span>
    `).join(``);let i=e.trim().toLowerCase(),a=p.friends.filter(e=>e.displayName.toLowerCase().includes(i)||e.username.toLowerCase().includes(i));if(a.length===0){n.innerHTML=`<div class="requests-empty-text">Không có bạn bè để thêm.</div>`;return}n.innerHTML=a.map(e=>{let t=p.selectedGroupMembers.has(e._id);return`
        <label class="picker-row ${t?`is-selected`:``}">
          <div class="picker-row-left">
            ${_(e,`avatar-sm`)}
            <div class="picker-row-info">
              <span class="picker-row-name">${m(e.displayName)}</span>
              <span class="picker-row-sub">@${m(e.username)}</span>
            </div>
          </div>
          <input type="checkbox" class="picker-checkbox" data-toggle-member="${m(e._id)}" ${t?`checked`:``}>
        </label>
      `}).join(``)}function z(){let e=document.getElementById(`friend-requests-list`);if(!e)return;let t=p.friendRequests[p.requestTab]||[];if(t.length===0){e.innerHTML=`<p class="requests-empty-text">${p.requestTab===`received`?`Bạn chưa có lời mời kết bạn nào.`:`Bạn chưa gửi lời mời kết bạn nào.`}</p>`;return}e.innerHTML=t.map(e=>{let t=p.requestTab===`received`?e.from:e.to;return`
        <div class="request-card">
          <div class="picker-row-left">
            ${_(t,`avatar-sm`)}
            <div class="picker-row-info">
              <span class="picker-row-name">${m(t?.displayName||`Người dùng`)}</span>
              <span class="picker-row-sub">@${m(t?.username||`user`)}</span>
            </div>
          </div>
          <div class="request-actions">
            ${p.requestTab===`received`?`<button type="button" class="btn-req-accept" data-accept-req="${m(e._id)}">Chấp nhận</button>
                   <button type="button" class="btn-req-decline" data-decline-req="${m(e._id)}">Từ chối</button>`:`<button type="button" class="btn-req-decline" data-cancel-req="${m(e._id)}">Hủy lời mời</button>`}
          </div>
        </div>
      `}).join(``)}function B(e){p.sidebarCollapsed=e;let t=document.getElementById(`app-chat`);t&&t.classList.toggle(`sidebar-collapsed`,e)}function V(){let e=document.getElementById(`profile-popover`),t=document.getElementById(`profile-bar-trigger`);e?.classList.add(`hidden`),t?.setAttribute(`aria-expanded`,`false`)}function H(){let e=document.getElementById(`profile-popover`),t=document.getElementById(`profile-bar-trigger`);if(!e)return;let n=e.classList.contains(`hidden`);e.classList.toggle(`hidden`,!n),t?.setAttribute(`aria-expanded`,String(n))}function U(){document.getElementById(`theme-toggle-checkbox`)?.addEventListener(`change`,e=>{b(e.target.checked?`dark`:`light`)}),document.querySelectorAll(`[data-set-theme]`).forEach(e=>{e.addEventListener(`click`,()=>{b(e.getAttribute(`data-set-theme`))})}),document.getElementById(`btn-toggle-sidebar`)?.addEventListener(`click`,()=>{B(!p.sidebarCollapsed)}),document.getElementById(`btn-toggle-sidebar-welcome`)?.addEventListener(`click`,()=>{B(!p.sidebarCollapsed)}),document.getElementById(`sidebar-backdrop`)?.addEventListener(`click`,()=>{B(!0)}),document.getElementById(`slot-chat-profile`)?.addEventListener(`click`,e=>{let t=e.target.closest(`.conversation-item`);if(t){let e=t.getAttribute(`data-kind`),n=t.getAttribute(`data-id`);e&&n&&k(e,n)}}),document.getElementById(`btn-new-message`)?.addEventListener(`click`,()=>{document.getElementById(`new-message-search`).value=``,L(),F(`modal-new-message`),document.getElementById(`new-message-search`)?.focus()}),document.getElementById(`btn-open-create-group`)?.addEventListener(`click`,()=>{p.selectedGroupMembers.clear(),document.getElementById(`group-name-input`).value=``,document.getElementById(`group-member-search`).value=``,R(),F(`modal-create-group`),document.getElementById(`group-name-input`)?.focus()}),document.getElementById(`btn-open-add-friend`)?.addEventListener(`click`,()=>{document.getElementById(`add-friend-username`).value=``;let e=document.getElementById(`add-friend-result`);e.innerHTML=``,e.classList.add(`hidden`),F(`modal-add-friend`),document.getElementById(`add-friend-username`)?.focus()}),document.getElementById(`profile-bar-trigger`)?.addEventListener(`click`,e=>{e.stopPropagation(),H()}),document.getElementById(`menu-open-account`)?.addEventListener(`click`,()=>{S(),F(`modal-profile-settings`)}),document.getElementById(`menu-open-notifications`)?.addEventListener(`click`,()=>{C(),z(),F(`modal-friend-requests`)}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-close-modal]`);if(t){I(t.getAttribute(`data-close-modal`));return}if(e.target.classList.contains(`modal-backdrop`)){e.target.classList.add(`hidden`);return}let n=document.getElementById(`profile-popover`),r=document.getElementById(`profile-bar-trigger`);n&&!n.classList.contains(`hidden`)&&!n.contains(e.target)&&!r?.contains(e.target)&&V();let i=document.getElementById(`emoji-picker-popover`),a=document.getElementById(`btn-toggle-emoji`);i&&!i.classList.contains(`hidden`)&&!i.contains(e.target)&&!a?.contains(e.target)&&(i.classList.add(`hidden`),a?.classList.remove(`active`))}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&(V(),document.getElementById(`emoji-picker-popover`)?.classList.add(`hidden`),document.querySelectorAll(`.modal-backdrop:not(.hidden)`).forEach(e=>e.classList.add(`hidden`)))}),document.getElementById(`new-message-search`)?.addEventListener(`input`,e=>{L(e.target.value)}),document.getElementById(`new-message-friends-list`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-pick-friend]`);if(!t)return;let n=t.getAttribute(`data-pick-friend`);I(`modal-new-message`),k(`friend`,n)}),document.getElementById(`group-member-search`)?.addEventListener(`input`,e=>{R(e.target.value)}),document.getElementById(`group-member-list`)?.addEventListener(`change`,e=>{let t=e.target.closest(`[data-toggle-member]`);if(!t)return;let n=t.getAttribute(`data-toggle-member`);t.checked?p.selectedGroupMembers.add(n):p.selectedGroupMembers.delete(n),R(document.getElementById(`group-member-search`)?.value||``)}),document.getElementById(`selected-group-members`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-unselect-member]`);t&&(p.selectedGroupMembers.delete(t.getAttribute(`data-unselect-member`)),R(document.getElementById(`group-member-search`)?.value||``))}),document.getElementById(`create-group-form`)?.addEventListener(`submit`,async e=>{e.preventDefault();let t=document.getElementById(`group-name-input`).value.trim();if(!t)return;let n=Array.from(p.selectedGroupMembers);if(n.length===0){y(`Vui lòng chọn ít nhất 1 thành viên vào nhóm!`,`error`);return}let i={_id:`group-${Date.now()}`,type:`group`,name:t,memberIds:[p.currentUser._id,...n],memberCount:n.length+1,lastMessage:`Nhóm mới được tạo`,lastTime:g(),unread:0};if(!p.isOfflineDemo)try{let e=await r.createConversation(`group`,t,n);e.data?.conversation?._id&&(i.conversationId=e.data.conversation._id)}catch{}p.groups.unshift(i),p.messagesByTarget[i._id]=[],I(`modal-create-group`),w(),k(`group`,i._id),y(`Đã tạo nhóm "${t}"`,`success`)}),document.getElementById(`add-friend-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=document.getElementById(`add-friend-username`).value.trim().replace(/^@/,``).toLowerCase(),n=document.getElementById(`add-friend-result`);if(!t||!n)return;if(n.classList.remove(`hidden`),t===p.currentUser.username.toLowerCase()){n.innerHTML=`<p class="add-friend-not-found">Đây là tài khoản của bạn.</p>`;return}let r=p.friends.find(e=>e.username.toLowerCase()===t);if(r){n.innerHTML=`
        <div class="picker-row-left">
          ${_(r,`avatar-sm`)}
          <div class="picker-row-info">
            <span class="picker-row-name">${m(r.displayName)}</span>
            <span class="picker-row-sub">@${m(r.username)} • Đã là bạn bè</span>
          </div>
        </div>
        <button type="button" class="btn-req-accept" data-chat-existing="${m(r._id)}">Nhắn tin</button>
      `;return}let i=f.find(e=>e.username.toLowerCase()===t)||{_id:`user-${t}`,displayName:t.charAt(0).toUpperCase()+t.slice(1),username:t},a=p.friendRequests.sent.some(e=>e.to?.username?.toLowerCase()===i.username.toLowerCase());n.innerHTML=`
      <div class="picker-row-left">
        ${_(i,`avatar-sm`)}
        <div class="picker-row-info">
          <span class="picker-row-name">${m(i.displayName)}</span>
          <span class="picker-row-sub">@${m(i.username)}</span>
        </div>
      </div>
      <button type="button" class="btn-req-accept" data-send-friend-req='${m(JSON.stringify(i))}' ${a?`disabled`:``}>
        ${a?`Đã gửi`:`Kết bạn`}
      </button>
    `}),document.getElementById(`add-friend-result`)?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-chat-existing]`);if(t){let e=t.getAttribute(`data-chat-existing`);I(`modal-add-friend`),k(`friend`,e);return}let n=e.target.closest(`[data-send-friend-req]`);if(!n)return;let r=JSON.parse(n.getAttribute(`data-send-friend-req`));p.friendRequests.sent.push({_id:`sent-${Date.now()}`,to:r}),n.textContent=`Đã gửi`,n.disabled=!0,C(),y(`Đã gửi lời mời kết bạn tới @${r.username}`,`success`)}),document.querySelectorAll(`[data-req-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{p.requestTab=e.getAttribute(`data-req-tab`),document.querySelectorAll(`[data-req-tab]`).forEach(t=>{let n=t===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,String(n))}),z()})}),document.getElementById(`friend-requests-list`)?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-accept-req]`),n=e.target.closest(`[data-decline-req]`),i=e.target.closest(`[data-cancel-req]`);if(t){let e=t.getAttribute(`data-accept-req`),n=p.friendRequests.received.find(t=>t._id===e);if(n?.from){if(!p.isOfflineDemo)try{await r.acceptFriendRequest(e)}catch{}p.friends.unshift({...n.from,online:!0,lastMessage:`Các bạn đã trở thành bạn bè!`,lastTime:g(),unread:1}),p.friendRequests.received=p.friendRequests.received.filter(t=>t._id!==e),T(),C(),z(),y(`Đã kết bạn với ${n.from.displayName}`,`success`)}return}if(n){let e=n.getAttribute(`data-decline-req`);p.friendRequests.received=p.friendRequests.received.filter(t=>t._id!==e),C(),z(),y(`Đã từ chối lời mời kết bạn`,`info`);return}if(i){let e=i.getAttribute(`data-cancel-req`);p.friendRequests.sent=p.friendRequests.sent.filter(t=>t._id!==e),C(),z(),y(`Đã hủy lời mời kết bạn`,`info`)}}),document.querySelectorAll(`[data-profile-tab]`).forEach(e=>{e.addEventListener(`click`,()=>{let t=e.getAttribute(`data-profile-tab`);document.querySelectorAll(`[data-profile-tab]`).forEach(t=>{let n=t===e;t.classList.toggle(`active`,n),t.setAttribute(`aria-selected`,String(n))}),[`account`,`config`,`security`].forEach(e=>{document.getElementById(`profile-panel-${e}`)?.classList.toggle(`hidden`,e!==t)})})}),document.getElementById(`profile-avatar-upload`)?.addEventListener(`change`,e=>{let t=e.target.files?.[0];if(!t)return;let n=new FileReader;n.onload=()=>{p.currentUser.avatarUrl=n.result,localStorage.setItem(`currentUser`,JSON.stringify(p.currentUser)),S(),O(),y(`Đã cập nhật ảnh đại diện!`,`success`)},n.readAsDataURL(t)}),document.getElementById(`profile-info-form`)?.addEventListener(`submit`,e=>{e.preventDefault(),p.currentUser.displayName=document.getElementById(`profile-input-displayname`).value.trim()||p.currentUser.displayName,p.currentUser.username=document.getElementById(`profile-input-username`).value.trim()||p.currentUser.username,p.currentUser.email=document.getElementById(`profile-input-email`).value.trim()||p.currentUser.email,p.currentUser.phone=document.getElementById(`profile-input-phone`).value.trim(),p.currentUser.bio=document.getElementById(`profile-input-bio`).value.trim(),localStorage.setItem(`currentUser`,JSON.stringify(p.currentUser)),S(),y(`Đã lưu thông tin tài khoản!`,`success`)}),document.getElementById(`config-online-status`)?.addEventListener(`change`,e=>{p.showOnlineStatus=e.target.checked,T(),D()}),document.getElementById(`config-enter-send`)?.addEventListener(`change`,e=>{p.enterToSend=e.target.checked}),document.getElementById(`profile-security-form`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=document.getElementById(`security-current-password`).value,n=document.getElementById(`security-new-password`).value,r=document.getElementById(`security-confirm-password`).value;if(!t||n.length<6){y(`Mật khẩu mới phải có ít nhất 6 ký tự!`,`error`);return}if(n!==r){y(`Mật khẩu xác nhận không khớp!`,`error`);return}e.target.reset(),y(`Cập nhật mật khẩu thành công!`,`success`)}),document.getElementById(`chat-send-form`)?.addEventListener(`submit`,P);let e=document.getElementById(`chat-message-input`);e?.addEventListener(`input`,()=>N(e)),e?.addEventListener(`keydown`,e=>{p.enterToSend&&e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),document.getElementById(`chat-send-form`)?.requestSubmit())}),document.getElementById(`btn-attach-file`)?.addEventListener(`click`,()=>{document.getElementById(`chat-file-input`)?.click()}),document.getElementById(`chat-file-input`)?.addEventListener(`change`,e=>{Array.from(e.target.files||[]).forEach(e=>{let t=URL.createObjectURL(e);p.pendingAttachments.push({name:e.name,url:t,isImage:e.type.startsWith(`image/`)})}),e.target.value=``,A()}),document.getElementById(`attachment-preview-bar`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-remove-att]`);if(!t)return;let n=Number(t.getAttribute(`data-remove-att`));p.pendingAttachments.splice(n,1),A()}),document.getElementById(`btn-toggle-emoji`)?.addEventListener(`click`,e=>{e.stopPropagation();let t=document.getElementById(`emoji-picker-popover`),n=document.getElementById(`btn-toggle-emoji`);if(!t)return;let r=t.classList.contains(`hidden`);t.classList.toggle(`hidden`,!r),n?.classList.toggle(`active`,r)}),document.getElementById(`emoji-categories`)?.addEventListener(`click`,e=>{let t=e.target.closest(`[data-cat]`);t&&(p.emojiCategory=t.getAttribute(`data-cat`),document.querySelectorAll(`.emoji-cat-btn`).forEach(e=>e.classList.toggle(`active`,e===t)),j())}),document.getElementById(`emoji-grid`)?.addEventListener(`click`,t=>{let n=t.target.closest(`[data-emoji]`);!n||!e||M(e,n.getAttribute(`data-emoji`))}),document.getElementById(`btn-chat-info`)?.addEventListener(`click`,()=>{let e=E(p.activeTarget);e&&y(p.activeTarget.kind===`group`?`Nhóm ${e.name} (${e.memberCount} thành viên)`:`${e.displayName} (@${e.username})`,`info`)})}async function W(){try{let[e,t,n,i]=await Promise.allSettled([r.getProfile(),r.getFriends(),r.getConversations(),r.getFriendRequests()]);if(e.status===`fulfilled`&&e.value.data?.user&&(p.currentUser={...p.currentUser,...e.value.data.user},localStorage.setItem(`currentUser`,JSON.stringify(p.currentUser))),t.status===`fulfilled`&&Array.isArray(t.value.data?.allFriends)){let e=t.value.data.allFriends.map(e=>{let t=e.userA?._id===p.currentUser._id?e.userB:e.userA;return t?{...t,online:!0,lastMessage:`Bắt đầu cuộc trò chuyện`,lastTime:``,unread:0}:null}).filter(Boolean);e.length>0&&(p.friends=e)}if(n.status===`fulfilled`&&Array.isArray(n.value.data?.conversations)){let e=n.value.data.conversations.filter(e=>e.type===`group`).map(e=>({_id:e._id,conversationId:e._id,type:`group`,name:e.group?.name||`Nhóm chat`,memberIds:(e.participants||[]).map(e=>e._id),memberCount:(e.participants||[]).length,lastMessage:e.lastMessage?.content||``,lastTime:e.lastMessagAt?new Date(e.lastMessagAt).toLocaleTimeString(`vi-VN`,{hour:`2-digit`,minute:`2-digit`}):``,unread:0}));e.length>0&&(p.groups=e)}i.status===`fulfilled`&&i.value.data&&(p.friendRequests={received:i.value.data.received||[],sent:i.value.data.sent||[]})}catch{}}async function G(){x(),b(p.theme);let e=localStorage.getItem(`currentUser`);if(e)try{p.currentUser={...p.currentUser,...JSON.parse(e)}}catch{}S(),w(),T(),C(),j(),D(),U();try{let e=(await n.refreshToken()).data.accessToken;t(e),await W(),S(),w(),T(),C()}catch(e){if(e.response&&(e.response.status===401||e.response.status===403)){t(null),localStorage.removeItem(`currentUser`),window.location.href=`login.html`;return}p.isOfflineDemo=!0,console.info(`Chạy giao diện Moji ở chế độ xem trước (chưa kết nối backend).`)}}document.addEventListener(`DOMContentLoaded`,G),document.addEventListener(`click`,async e=>{if(e.target.closest(`#logout-btn`))try{await n.logout()}catch(e){console.error(`Lỗi khi gọi API logout:`,e)}finally{t(null),localStorage.removeItem(`currentUser`),window.location.href=`login.html`}});