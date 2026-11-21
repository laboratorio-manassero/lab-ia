# Capítulo 3: Representación Espectral Diagonal del Operador Libre en el Espacio Dual de Mellin

## 3.1 El Operador de Multiplicación Dual
Sobre el espacio de Hilbert dual $L^2(\mathbb{R}, d\gamma)$, obtenido mediante la transformada de Mellin unitaria $\mathcal{M}_{1/2}: L^2(J, dx) \to L^2(\mathbb{R}, d\gamma)$ definida en la Sección 2.3, se establece la representación diagonal del operador espectral de dilación. Definimos el espacio de Sobolev espectral de orden 2 sobre $\mathbb{R}$ mediante:
$$\mathcal{H}^2(\mathbb{R}, d\gamma) := \left\{ \psi \in L^2(\mathbb{R}, d\gamma) \;\middle|\; \gamma^2 \psi(\gamma) \in L^2(\mathbb{R}, d\gamma) \right\}.$$

Definimos el operador de multiplicación espectral $H_\mathcal{M}: \mathcal{D}(H_\mathcal{M}) \subset L^2(\mathbb{R}, d\gamma) \to L^2(\mathbb{R}, d\gamma)$ con dominio denso $\mathcal{D}(H_\mathcal{M}) = \mathcal{H}^2(\mathbb{R}, d\gamma)$ mediante la acción puntual:
$$(H_\mathcal{M} \psi)(\gamma) := \left( \gamma^2 + \frac{1}{4} \right) \psi(\gamma), \quad \text{casi en todas partes en } \mathbb{R}.$$

---

## 3.2 Equivalencia Espectral Unitaria
Conectamos el operador de multiplicación $H_\mathcal{M}$ con la representación espectral continuada del operador diferencial transformado de Laplace-Beltrami sobre la línea crítica.

### Teorema 3.1 (Autoadjunticidad y Espectro del Operador Dual)
El operador de multiplicación $H_\mathcal{M}$ en $L^2(\mathbb{R}, d\gamma)$ es denso en su dominio y autoadjunto ($H_\mathcal{M}^* = H_\mathcal{M}$). Su espectro es puramente continuo y está dado por $\sigma(H_\mathcal{M}) = \sigma_{cont}(H_\mathcal{M}) = [1/4, \infty)$.

#### Demostración
Dado que $\phi(\gamma) = \gamma^2 + \frac{1}{4}$ es una función a valores reales, medible según Lebesgue y acotada inferiormente sobre $\mathbb{R}$, el operador de multiplicación asociado es simétrico. Para verificar la coincidencia de dominios $\mathcal{D}(H_\mathcal{M}^*) = \mathcal{D}(H_\mathcal{M})$, sea $g \in \mathcal{D}(H_\mathcal{M}^*)$ tal que existe $h \in L^2(\mathbb{R}, d\gamma)$ satisfaciendo $\langle H_\mathcal{M} f, g \rangle = \langle f, h \rangle$ para todo $f \in \mathcal{D}(H_\mathcal{M})$.
Por la definición del producto escalar en $L^2(\mathbb{R}, d\gamma)$:
$$\int_{-\infty}^\infty \left(\gamma^2 + \frac{1}{4}\right) f(\gamma) \overline{g(\gamma)} \, d\gamma = \int_{-\infty}^\infty f(\gamma) \overline{h(\gamma)} \, d\gamma.$$
Como el conjunto de funciones de prueba $C_c^\infty(\mathbb{R})$ es denso en $L^2(\mathbb{R}, d\gamma)$, se deduce por el lema fundamental del cálculo de variaciones que $h(\gamma) = \left(\gamma^2 + \frac{1}{4}\right) g(\gamma)$ casi en todas partes. En consecuencia, $g \in \mathcal{H}^2(\mathbb{R}, d\gamma) = \mathcal{D}(H_\mathcal{M})$, lo que prueba que $H_\mathcal{M}^* = H_\mathcal{M}$.

Para determinar el espectro, la resolución de la identidad proyectiva asociada al operador de multiplicación por la función real continua $\phi(\gamma) \ge 1/4$ establece directamente que la imagen esencial de $\phi$ es el intervalo $[1/4, \infty)$. La ausencia de autovectores en $L^2(\mathbb{R}, d\gamma)$ excluye el espectro puntual, concluyendo que $\sigma(H_\mathcal{M}) = \sigma_{cont}(H_\mathcal{M}) = [1/4, \infty)$. Esto completa la demostración. ◼