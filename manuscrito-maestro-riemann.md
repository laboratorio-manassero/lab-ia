# MANUSCRITO MAESTRO DEFINITIVO: MODELO GEOMÉTRICO DEL OVILLO DE MANASSERO Y SU ESTRUCTURA OPERATORIAL CONVERGENTE HACIA LA HIPÓTESIS DE RIEMANN

---

## CAPÍTULO I: MARCO GEOMÉTRICO Y ESTRUCTURA MÉTRICA DE LA VARIEDAD $\mathcal{M}$

### 1.1 Definición de la Variedad y Tensor Métrico de Manassero

Sea $\mathcal{M} = \mathbb{R}_{\ge 0} \times \mathbb{R} = \{(u,v) \in \mathbb{R}^2 \mid u \ge 0, v \in \mathbb{R}\}$ una variedad diferenciable bidimensional, orientable, con frontera suave $\partial\mathcal{M} = \{0\} \times \mathbb{R}$. La variedad está equipada con el sistema de coordenadas globales $(u,v)$.

#### Definición 1.1 (Función de Deformación a Escala).
Definimos la función de deformación a escala $Q: \mathcal{M} \to \mathbb{R}^+$ mediante la forma cuadrática modificada:

$$Q(u,v) = 4a^2(1+u^2) + v^2, \quad \text{donde } a = \frac{R_{\max} L}{2\pi} > 0$$

con $R_{\max}, L \in \mathbb{R}^+$ parámetros característicos de la geometría compactificada.

#### Definición 1.2 (Tensor Métrico de Manassero).
El tensor métrico riemanniano $g \in \Gamma(T^*\mathcal{M} \otimes T^*\mathcal{M})$ se define en el cuadro de coordenadas $(u,v)$ como la estructura diagonal:

$$g = g_{uu}(u,v) \, du \otimes du + g_{vv}(u,v) \, dv \otimes dv = \frac{Q(u,v)}{4} \, du^2 + dv^2$$

En representación matricial covariante y contravariante:

$$[g_{ij}] = \begin{pmatrix} \frac{Q(u,v)}{4} & 0 \\ 0 & 1 \end{pmatrix}, \quad [g^{ij}] = \begin{pmatrix} \frac{4}{Q(u,v)} & 0 \\ 0 & 1 \end{pmatrix}$$

---

### 1.2 Invariantes Geométricos Locales y Conexión de Levi-Civita

#### Proposición 1.1 (Elemento de Volumen y Determinante Métrico).
El determinante del tensor métrico es $\det(g) = \frac{Q(u,v)}{4}$. La 2-forma de volumen riemanniana canónica $d\mu_g$ sobre $\mathcal{M}$ viene dada por:

$$d\mu_g = \sqrt{\det(g)} \, du \wedge dv = \frac{\sqrt{Q(u,v)}}{2} \, du \wedge dv$$

#### Proposición 1.2 (Símbolos de Christoffel).
La conexión de Levi-Civita $\nabla$ asociada a $(\mathcal{M}, g)$ admite como únicos símbolos de Christoffel no nulos los siguientes:

$$\Gamma_{uu}^u = \frac{4a^2 u}{Q(u,v)}, \quad \Gamma_{uu}^v = -\frac{v}{4}, \quad \Gamma_{uv}^u = \Gamma_{vu}^u = \frac{v}{Q(u,v)}$$

*Demostración.* Recordando la expresión $\Gamma_{ij}^k = \frac{1}{2} g^{kl} \left( \partial_i g_{jl} + \partial_j g_{il} - \partial_l g_{ij} \right)$:
1. Para $\Gamma_{uu}^u$: $\frac{1}{2} g^{uu} \partial_u g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \partial_u \left(\frac{Q}{4}\right) = \frac{1}{2 Q} (8a^2 u) = \frac{4a^2 u}{Q(u,v)}$.
2. Para $\Gamma_{uu}^v$: $-\frac{1}{2} g^{vv} \partial_v g_{uu} = -\frac{1}{2} (1) \partial_v \left(\frac{Q}{4}\right) = -\frac{v}{4}$.
3. Para $\Gamma_{uv}^u$: $\frac{1}{2} g^{uu} \partial_v g_{uu} = \frac{1}{2} \left(\frac{4}{Q}\right) \left(\frac{2v}{4}\right) = \frac{v}{Q(u,v)}$.
Los demás componentes se anulan idénticamente. $\blacksquare$

---

### 1.3 Curvatura Gaussiana Estrictamente Negativa

#### Teorema 1.1 (Curvatura Gaussiana de la Variedad).
La curvatura gaussiana $K(u,v)$ de la variedad riemanniana $(\mathcal{M}, g)$ es estrictamente negativa en todo punto $(u,v) \in \mathcal{M}$ y viene dada por:

$$K(u,v) = -\frac{4a^2(1+u^2)}{Q(u,v)^2} < 0, \quad \forall (u,v) \in \mathcal{M}$$

*Demostración.* Para una métrica riemanniana diagonal $ds^2 = E(u,v) du^2 + G(u,v) dv^2$ con $E(u,v) = \frac{Q(u,v)}{4}$ y $G(u,v) = 1$, aplicando la fórmula de Brioschi/Gauss:

$$K = -\frac{1}{2\sqrt{EG}} \left[ \frac{\partial}{\partial v}\left(\frac{\partial_v E}{\sqrt{EG}}\right) + \frac{\partial}{\partial u}\left(\frac{\partial_u G}{\sqrt{EG}}\right) \right]$$

Dado que $G = 1$, se tiene $\partial_u G = 0$. Evaluando las derivadas:

$$\partial_v E = \frac{\partial}{\partial v}\left(\frac{Q}{4}\right) = \frac{v}{2}, \quad \sqrt{EG} = \frac{\sqrt{Q}}{2}$$

$$\frac{\partial_v E}{\sqrt{EG}} = \frac{v/2}{\sqrt{Q}/2} = \frac{v}{\sqrt{Q(u,v)}}$$

Derivando con respecto a $v$:

$$\frac{\partial}{\partial v}\left(\frac{v}{\sqrt{Q}}\right) = \frac{\sqrt{Q} - v \frac{2v}{2\sqrt{Q}}}{Q} = \frac{Q - v^2}{Q^{3/2}} = \frac{4a^2(1+u^2)}{Q(u,v)^{3/2}}$$

Sustituyendo en la expresión de $K$:

$$K(u,v) = -\frac{1}{\sqrt{Q}} \left[ \frac{4a^2(1+u^2)}{Q^{3/2}} \right] = -\frac{4a^2(1+u^2)}{Q(u,v)^2}$$

Como $a > 0$ y $(1+u^2) \ge 1$ para todo $u \in [0, \infty)$, el numerador satisface $4a^2(1+u^2) > 0$. Al ser $Q(u,v)^2 > 0$, concluimos que $K(u,v) < 0$ globalmente sobre $\mathcal{M}$. $\blacksquare$

---

### 1.4 Isometría de Reflexión e Invariante Central

#### Teorema 1.2 (Isometría Discreta).
La aplicación de reflexión transversal $\mathcal{R}: \mathcal{M} \to \mathcal{M}$ definida por $\mathcal{R}(u,v) = (u, -v)$ es una isometría lisa e involutiva ($\mathcal{R}^2 = \operatorname{id}_{\mathcal{M}}$) de la variedad $(\mathcal{M}, g)$.

*Demostración.* El pull-back de la métrica bajo $\mathcal{R}$ satisface:

$$\mathcal{R}^* g = \frac{Q(u, -v)}{4} du^2 + d(-v)^2 = \frac{Q(u,v)}{4} du^2 + dv^2 = g$$

dado que $Q(u,-v) = 4a^2(1+u^2) + (-v)^2 = Q(u,v)$. Por lo tanto, $\mathcal{R}$ preserva la métrica. $\blacksquare$

El conjunto de puntos fijos de la involución es la subvariedad frontera-central $\operatorname{Fix}(\mathcal{R}) = \{(u,v) \in \mathcal{M} : v = 0\} \cong \mathbb{R}_{\ge 0}$.

---

## CAPÍTULO II: ESTRUCTURA OPERATORIAL Y ESPACIO DE HILBERT CANÓNICO

### 2.1 Formulación del Espacio de Hilbert $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$

#### Definición 2.1 (Espacio de Hilbert del Ovillo).
Definimos el espacio de Hilbert complejo $\mathcal{H} = L^2(\mathcal{M}, d\mu_g)$ como el espacio de clases de equivalencia de funciones mensurables $f: \mathcal{M} \to \mathbb{C}$ integrables al cuadrado respecto a la medida $d\mu_g$:

$$\mathcal{H} = \left\{ f: \mathcal{M} \to \mathbb{C} \ \middle|\ \int_{\mathcal{M}} |f(u,v)|^2 \, d\mu_g < \infty \right\}$$

dotado del producto interno escalar:

$$\langle f, h \rangle_{\mathcal{H}} = \frac{1}{2} \int_{0}^{\infty} du \int_{-\infty}^{\infty} dv \, f(u,v) \overline{h(u,v)} \sqrt{Q(u,v)}$$

---

### 2.2 Descomposición Chiral en Subespacios de Paridad

#### Definición 2.2 (Operador de Involución Paridad).
El operador de representación funcional $T_{\mathcal{R}}: \mathcal{H} \to \mathcal{H}$ inducido por la isometría $\mathcal{R}$ actúa según $(T_{\mathcal{R}} f)(u,v) = f(u,-v)$.

#### Proposición 2.1 (Propiedades del Operador $T_{\mathcal{R}}$).
El operador $T_{\mathcal{R}}$ es autoadjunto y unitario sobre $\mathcal{H}$, cumpliendo $T_{\mathcal{R}}^* = T_{\mathcal{R}}$ y $T_{\mathcal{R}}^2 = I$. Sus autovalores son $\lambda = \pm 1$.

#### Teorema 2.1 (Descomposición Ortogonal).
El espacio de Hilbert $\mathcal{H}$ admite la descomposición en suma directa de subespacios propios ortogonales de paridad:

$$\mathcal{H} = \mathcal{H}^+ \oplus \mathcal{H}^-$$

donde $\mathcal{H}^\pm = \{ f \in \mathcal{H} \mid T_{\mathcal{R}} f = \pm f \}$, con proyectores ortogonales $P_\pm = \frac{1}{2}(I \pm T_{\mathcal{R}})$.

---

### 2.3 Operador de Laplace-Beltrami $\Delta_g$

#### Teorema 2.2 (Forma Analítica del Laplaciano).
El operador intrínseco de Laplace-Beltrami $\Delta_g = \operatorname{div} \circ \nabla$ actuando sobre el espacio de funciones suaves de soporte compacto $C_c^\infty(\operatorname{int}\mathcal{M})$ admite la representación diferencial:

$$\Delta_g = \frac{4}{Q(u,v)} \frac{\partial^2}{\partial u^2} - \frac{16 a^2 u}{Q(u,v)^2} \frac{\partial}{\partial u} + \frac{\partial^2}{\partial v^2} + \frac{v}{Q(u,v)} \frac{\partial}{\partial v}$$

*Demostración.* Aplicando la fórmula explícita en coordenadas para el operador de Laplace-Beltrami:

$$\Delta_g f = \frac{1}{\sqrt{\det(g)}} \partial_i \left( \sqrt{\det(g)} g^{ij} \partial_j f \right)$$

Sustituyendo $\sqrt{\det(g)} = \frac{\sqrt{Q}}{2}$ y la diagonal de $g^{ij}$:

$$\Delta_g f = \frac{2}{\sqrt{Q}} \left[ \frac{\partial}{\partial u} \left( \frac{\sqrt{Q}}{2} \cdot \frac{4}{Q} \frac{\partial f}{\partial u} \right) + \frac{\partial}{\partial v} \left( \frac{\sqrt{Q}}{2} \cdot 1 \cdot \frac{\partial f}{\partial v} \right) \right]$$

$$\Delta_g f = \frac{4}{\sqrt{Q}} \frac{\partial}{\partial u} \left( Q^{-1/2} \frac{\partial f}{\partial u} \right) + \frac{1}{\sqrt{Q}} \frac{\partial}{\partial v} \left( \sqrt{Q} \frac{\partial f}{\partial v} \right)$$

Desarrollando las derivadas del producto mediante $\partial_u (Q^{-1/2}) = -\frac{1}{2} Q^{-3/2} (8a^2 u) = -\frac{4a^2 u}{Q^{3/2}}$ y $\partial_v (\sqrt{Q}) = \frac{v}{\sqrt{Q}}$:

$$\frac{4}{\sqrt{Q}} \left[ Q^{-1/2} \frac{\partial^2 f}{\partial u^2} - \frac{4a^2 u}{Q^{3/2}} \frac{\partial f}{\partial u} \right] = \frac{4}{Q} \frac{\partial^2 f}{\partial u^2} - \frac{16a^2 u}{Q^2} \frac{\partial f}{\partial u}$$

$$\frac{1}{\sqrt{Q}} \left[ \sqrt{Q} \frac{\partial^2 f}{\partial v^2} + \frac{v}{\sqrt{Q}} \frac{\partial f}{\partial v} \right] = \frac{\partial^2 f}{\partial v^2} + \frac{v}{Q} \frac{\partial f}{\partial v}$$

Sumando ambas contribuciones se obtiene la forma final de $\Delta_g$. $\blacksquare$

---

## CAPÍTULO III: ISOMORFISMO UNITARIO DE LIOUVILLE Y DINÁMICA EFECTIVA DE SCHRÖDINGER

### 3.1 Transformación de Liouville a la Medida Plana

Para analizar la estructura espectral de $H_g \equiv -\Delta